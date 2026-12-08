
import {
  Component,
  effect,
  OnInit,
  OnDestroy,
  TemplateRef,
  ViewChild
} from '@angular/core';

import {
  GridApi,
  GridReadyEvent,
  ColDef,
  GridOptions
} from 'ag-grid-community';

import {
  NgbModal,
  NgbModalRef
} from '@ng-bootstrap/ng-bootstrap';

import { Subscription } from 'rxjs';

import { ToolbarHostService } from
  '../../../../libs/shared/ui/toolbar/toolbar-host.service';

import { TabService } from
  '../../../../libs/shared/ui/tabs/tab.service';

import { LayoutService } from
  '../../../layout/layout.service';

import { PersonelService } from
  '../../../../libs/core/api/personel.service';

import { PersonelToolbarStateService } from
  '../_state/personel-toolbar.state.service';

import { PersonelToolbarFactory } from
  '../_factory/personel-toolbar.factory';

import { PERSONEL_COLUMNS } from
  '../_factory/personel.column';


// =============================================
// TOPLU MAAŞ GÜNCELLEME MODELİ
// =============================================

interface BulkSalaryPersonel {
  id: number;
  name: string;
  lastName: string;
  departman: string;

  totalMonthlyCost: number;
  newMonthlyCost: number | null;

  selected: boolean;
}


@Component({
  selector: 'app-personel-list',
  standalone: false,
  templateUrl: './personel-list.component.html',
  styleUrl: './personel-list.component.scss'
})
export class PersonelListComponent
  implements OnInit, OnDestroy {

  // =============================================
  // GRID DEĞİŞKENLERİ
  // =============================================

  isBrowser = false;

  rowData: any[] = [];
  allData: any[] = [];
  visibleRows: any[] = [];

  selectedItem: any | null = null;

  dynamicKeys: string[] = [];

  private gridApi?: GridApi<any>;

  isLoading = false;

  private refreshSubscription?: Subscription;

  // =============================================
  // TOPLU MAAŞ MODALI
  // =============================================

  private bulkModalRef?: NgbModalRef;

  bulkPersonels: BulkSalaryPersonel[] = [];

  bulkLoading = false;
  bulkSaving = false;

  bulkSearch = '';

  bulkError = '';
  bulkSuccess = '';

  commonSalary: number | null = null;

  // =============================================
  // GRID OPTIONS
  // =============================================

  gridOptions: GridOptions = {
    suppressNoRowsOverlay: true,
    suppressLoadingOverlay: true
  };

  defaultColDef: ColDef = {
    wrapHeaderText: true,
    autoHeaderHeight: true,
    filter: 'agTextColumnFilter',
    floatingFilter: true
  };

  // =============================================
  // CONSTRUCTOR
  // =============================================

  constructor(
    private repoService: PersonelService,
    private modalService: NgbModal,

    public host: ToolbarHostService,

    public _PersonelToolbarStateService:
      PersonelToolbarStateService,

    private tabService: TabService,
    private layoutService: LayoutService
  ) {

    effect(() => {

      this.layoutService.sidebarOpen();

      if (this.gridApi) {

        setTimeout(() => {
          this.gridApi?.sizeColumnsToFit();
        }, 300);

      }

    });

  }

  // =============================================
  // INIT
  // =============================================
@ViewChild('bulkSalaryModal')
bulk!: TemplateRef<any>;
  ngOnInit(): void {

    this.refreshSubscription =
      this._PersonelToolbarStateService.refresh$
        .subscribe(() => {

          void this.loadPage(1, true);

        });

    const ctx =
      this._PersonelToolbarStateService.ctx;

    ctx.onTabActivated = (tabId: string) => {
    };

    ctx.headerActions = {

      refresh: async () => {

        this.tabService.updateGridState(
          this.gridKey,
          null as any
        );

        await this.loadPage(1, true);
      },

      firstPage: () =>
        this.loadPage(1),

      prevPage: () =>
        this.loadPage(
          ctx.pagination!.page - 1
        ),

      nextPage: () =>
        this.loadPage(
          ctx.pagination!.page + 1
        ),

      lastPage: () =>
        this.loadPage(
          ctx.pagination!.totalPages
        ),

      goToPage: (page: number) =>
        this.loadPage(page),

      new: () => this.add(),

      edit: () => this.update(),

      delete: () => this.deleteSelected(),
       // TOPLU MAAŞ GÜNCELLEME MODALI
    topluGuncelle: () => {
      void this.openBulkSalaryModal(this.bulk);
    }

    };

    this.host.setHeaderToolbar(
      PersonelToolbarFactory.grid(ctx)
    );

  }

  ngOnDestroy(): void {
    this.refreshSubscription?.unsubscribe();
    this.bulkModalRef?.dismiss();
  }

  // =============================================
  // GRID READY
  // =============================================

  async getList(
    params: GridReadyEvent<any>
  ): Promise<void> {

    this.gridApi = params.api;

    this.gridApi.setGridOption(
      'columnDefs',
      PERSONEL_COLUMNS
    );

    const cache = this.getGridCache();

    if (cache?.rows) {

      this.rowData = cache.rows;

      const ctx =
        this._PersonelToolbarStateService.ctx;

      ctx.pagination!.page = 1;

      ctx.pagination!.totalCount =
        cache.totalCount ?? 0;

      ctx.pagination!.totalPages =
        cache.totalPages ?? 1;

      setTimeout(() => {
        this.selectFirstRow();
      }, 0);

      return;
    }

    await this.loadPage(1);
  }

  // =============================================
  // PERSONEL LİSTESİ
  // =============================================

  async loadPage(
    page: number,
    forceReload = false
  ): Promise<void> {

    const ctx =
      this._PersonelToolbarStateService.ctx;

    const pagination = ctx.pagination!;

    const safePage = Math.max(1, page);

    pagination.page = safePage;

    this.isLoading = true;

    try {

      const result =
        await this.repoService.getAll({
          page: safePage,
          pageSize: pagination.pageSize
        });

      this.rowData = result.items ?? [];

      pagination.totalPages =
        result.pages ?? 1;

      pagination.totalCount =
        result.count ?? 0;

      setTimeout(() => {
        this.selectFirstRow();
      }, 0);

    } catch (error) {

      console.error(
        'Personel listesi alınamadı:',
        error
      );

    } finally {

      this.isLoading = false;

    }
  }

  // =============================================
  // GRID SATIR TIKLAMA
  // =============================================

  onRowClicked(event: any): void {

    this.selectedItem =
      event.data ?? null;

  }

  // =============================================
  // PERSONEL DETAY AÇ
  // =============================================

  onRowDoubleClick(event: any): void {

    const row = event.data;

    if (!row) return;

    const href =
      `/features/personel/detay/${row.id}`;

    this.tabService.openTab({

      id: href,

      title:
        `#${row.seri ??
        row.name + ' ' + row.lastName}`,

      href,

      closable: true,

      dirty: false,

      context: {
        data: row
      }

    });
  }

  // =============================================
  // PERSONEL OLUŞTUR
  // =============================================

  add(): void {

    const href =
      '/features/personel/create';

    this.tabService.openTab({

      id: href,
      title: 'Personel Oluştur',
      href,
      closable: true,
      dirty: false

    });
  }

  // =============================================
  // PERSONEL GÜNCELLE
  // =============================================

  update(): void {

    const row = this.selectedItem;

    if (!row) return;

    const currentTabId =
      this.tabService.activeTabId();

    const href =
      `/features/personel/detay/${row.id}`;

    this.tabService.openTab({

      id: href,

      title:
        `#${row.seri ??
        row.name + ' ' + row.lastName}`,

      href,

      closable: true,

      dirty: false,

      context: {
        data: row,
        parentTabId: currentTabId
      }

    });
  }

  // =============================================
  // PERSONEL SİL
  // =============================================

  async deleteSelected(): Promise<void> {

    if (!this.selectedItem) return;

    const confirmed = confirm(
      'Bu kaydı silmek istiyor musunuz?'
    );

    if (!confirmed) return;

    try {

      await this.repoService.delete(
        this.selectedItem.id
      );

      this.tabService.updateGridState(
        this.gridKey,
        null as any
      );

      await this.loadPage(1, true);

    } catch (error) {

      console.error(
        'Personel silme hatası:',
        error
      );

    }
  }

  // =============================================
  // İLK SATIRI SEÇ
  // =============================================

  private selectFirstRow(): void {

    if (!this.gridApi) return;

    const firstNode =
      this.gridApi.getDisplayedRowAtIndex(0);

    if (!firstNode) return;

    firstNode.setSelected(true);

    this.selectedItem =
      firstNode.data ?? null;
  }

  // =============================================
  // TOPLU MAAŞ - GETTER'LAR
  // =============================================

  get bulkSelectedCount(): number {

    return this.bulkPersonels.filter(
      x => x.selected
    ).length;

  }

  get bulkAllSelected(): boolean {

    return this.bulkPersonels.length > 0 &&
      this.bulkPersonels.every(
        x => x.selected
      );

  }

  get filteredBulkPersonels():
    BulkSalaryPersonel[] {

    const search = this.bulkSearch
      .trim()
      .toLocaleLowerCase('tr-TR');

    if (!search) {
      return this.bulkPersonels;
    }

    return this.bulkPersonels.filter(
      personel => {

        const text = [
          personel.id,
          personel.name,
          personel.lastName,
          personel.departman
        ]
          .join(' ')
          .toLocaleLowerCase('tr-TR');

        return text.includes(search);
      }
    );
  }

  // =============================================
  // TOPLU MAAŞ MODALINI AÇ
  // =============================================

  async openBulkSalaryModal(
    content: TemplateRef<any>
  ): Promise<void> {

    if (this.bulkModalRef) return;

    this.bulkError = '';
    this.bulkSuccess = '';

    this.bulkSearch = '';
    this.commonSalary = null;

    this.bulkPersonels = [];

    const modalRef = this.modalService.open(
      content,
      {
        size: 'xl',
        centered: true,
        scrollable: true,
        backdrop: 'static',
        keyboard: false,
        windowClass: 'personel-salary-modal'
      }
    );

    this.bulkModalRef = modalRef;

    modalRef.result.then(
      () => {
        if (this.bulkModalRef === modalRef) {
          this.bulkModalRef = undefined;
        }
      },
      () => {
        if (this.bulkModalRef === modalRef) {
          this.bulkModalRef = undefined;
        }
      }
    );

    await this.loadBulkPersonels();
  }

  // =============================================
  // TÜM PERSONELLERİ GETİR
  // =============================================

  async loadBulkPersonels(): Promise<void> {

    this.bulkLoading = true;
    this.bulkError = '';

    try {

      const response =
        await this.repoService.getList();

      const data: any = response;

      const list: any[] =
        Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
            ? data.items
            : Array.isArray(data?.data)
              ? data.data
              : Array.isArray(data?.data?.items)
                ? data.data.items
                : [];

      this.bulkPersonels = list
        .map((item: any) => {

          const salary = Number(
            item.totalMonthlyCost ?? 0
          );

          return {

            id: Number(item.id),

            name: String(
              item.name ?? ''
            ),

            lastName: String(
              item.lastName ?? ''
            ),

            departman: String(
              item.departman ?? ''
            ),

            totalMonthlyCost: salary,

            newMonthlyCost: salary,

            selected: false

          } as BulkSalaryPersonel;

        })
        .filter(personel =>
          Number.isInteger(personel.id) &&
          personel.id > 0
        );

      if (!this.bulkPersonels.length) {

        this.bulkError =
          'Personel bulunamadı.';

      }

    } catch (error) {

      console.error(
        'Personel yükleme hatası:',
        error
      );

      this.bulkPersonels = [];

      this.bulkError =
        'Personeller yüklenemedi.';

    } finally {

      this.bulkLoading = false;

    }
  }

  // =============================================
  // TÜMÜNÜ SEÇ
  // =============================================

  selectAllBulkPersonels(
    checked: boolean
  ): void {

    this.bulkPersonels.forEach(
      personel => {

        personel.selected = checked;

      }
    );
  }

  // =============================================
  // TEK PERSONEL SEÇ
  // =============================================

  selectBulkPersonel(
    personel: BulkSalaryPersonel,
    checked: boolean
  ): void {

    personel.selected = checked;

  }

  // =============================================
  // ORTAK MAAŞ DEĞERİ
  // =============================================

  onCommonSalaryChange(
    value: string
  ): void {

    if (value.trim() === '') {

      this.commonSalary = null;

      return;
    }

    const salary = Number(value);

    this.commonSalary =
      Number.isFinite(salary)
        ? salary
        : null;
  }

  // =============================================
  // ORTAK MAAŞI SEÇİLENLERE UYGULA
  // =============================================

  applyCommonSalary(): void {

    this.bulkError = '';
    this.bulkSuccess = '';

    if (
      this.commonSalary === null ||
      !Number.isFinite(this.commonSalary) ||
      this.commonSalary < 0
    ) {

      this.bulkError =
        'Geçerli bir maaş tutarı giriniz.';

      return;
    }

    if (this.bulkSelectedCount === 0) {

      this.bulkError =
        'Önce personel seçiniz.';

      return;
    }

    this.bulkPersonels.forEach(
      personel => {

        if (personel.selected) {

          personel.newMonthlyCost =
            this.commonSalary;

        }
      }
    );

    this.bulkSuccess =
      `${this.bulkSelectedCount} personel için ` +
      'ortak maaş uygulandı. Kaydetmek için ' +
      'Seçilenleri Güncelle butonuna basınız.';
  }

  // =============================================
  // PERSONELİN YENİ MAAŞINI DÜZENLE
  // =============================================

  onBulkSalaryChange(
    personel: BulkSalaryPersonel,
    value: string
  ): void {

    this.bulkSuccess = '';

    if (value.trim() === '') {

      personel.newMonthlyCost = null;

      return;
    }

    const salary = Number(value);

    personel.newMonthlyCost =
      Number.isFinite(salary)
        ? salary
        : null;
  }

  // =============================================
  // TOPLU MAAŞLARI KAYDET
  // =============================================

  async saveBulkSalaries(): Promise<void> {

    if (
      this.bulkSaving ||
      this.bulkLoading
    ) return;

    this.bulkError = '';
    this.bulkSuccess = '';

    // Yalnızca checkbox seçili personeller
    const selected = this.bulkPersonels.filter(
      x => x.selected
    );

    if (!selected.length) {

      this.bulkError =
        'En az bir personel seçiniz.';

      return;
    }

    // Maaş doğrulaması
    const invalid = selected.some(x =>

      x.newMonthlyCost === null ||

      !Number.isFinite(
        x.newMonthlyCost
      ) ||

      x.newMonthlyCost < 0

    );

    if (invalid) {

      this.bulkError =
        'Seçilen personellerin maaş tutarları geçersiz.';

      return;
    }

    // Önce son maaşları göstererek onay al
    const allSameSalary = selected.every(
      x => x.newMonthlyCost ===
        selected[0].newMonthlyCost
    );

    const confirmationText =
      allSameSalary
        ? `${selected.length} personelin aylık maliyeti ` +
          `${selected[0].newMonthlyCost!.toLocaleString('tr-TR')} TL ` +
          'olarak güncellenecek. Onaylıyor musunuz?'
        : `${selected.length} personelin aylık maliyeti ` +
          'seçilen tutarlara güncellenecek. ' +
          'Onaylıyor musunuz?';

    if (!confirm(confirmationText)) {
      return;
    }

    const dto = {

      personels: selected.map(
        personel => ({

          id: personel.id,

          totalMonthlyCost:
            personel.newMonthlyCost!

        })
      )

    };

    this.bulkSaving = true;

    try {

      const response =
        await this.repoService.updateSalaries(dto);

      if (response?.success === false) {

        throw new Error(
          response.message ||
          'Toplu güncelleme başarısız.'
        );

      }

      // Grid cache temizle
      this.tabService.updateGridState(
        this.gridKey,
        null as any
      );

      // Listeyi yeniden yükle
      await this.loadPage(1, true);

      // Modalı kapat
      this.bulkModalRef?.close();

    } catch (error: any) {

      console.error(
        'Toplu maaş güncelleme hatası:',
        error
      );

      this.bulkError =
        error?.error?.message ||
        error?.message ||
        'Maaşlar güncellenemedi.';

    } finally {

      this.bulkSaving = false;

    }
  }

  // =============================================
  // MODALI KAPAT
  // =============================================

  closeBulkSalaryModal(): void {

    if (this.bulkSaving) return;

    this.bulkModalRef?.dismiss();

  }

  // =============================================
  // TRACK BY
  // =============================================

  trackBulkPersonel(
    index: number,
    personel: BulkSalaryPersonel
  ): number {

    return personel.id;
  }

  // =============================================
  // GRID CACHE
  // =============================================

  private get gridKey(): string {
    return 'Personel-grid';
  }

  private getGridCache() {

    return this.tabService.getGridState(
      this.gridKey
    );

  }
}
