import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { GridApi, GridReadyEvent, ColDef, RowClassRules, GridOptions } from 'ag-grid-community';
import { ProjeType } from '../../../../libs/domain/siparis-genel/siparis-genel-models';
import { ToolbarHostService } from '../../../../libs/shared/ui/toolbar/toolbar-host.service';
import { TabService } from '../../../../libs/shared/ui/tabs/tab.service';
import { GridCacheState } from '../../../../libs/shared/ui/tabs/tab-model';
import { PageAction } from './page-header/page-header.component';
import { FiyatListesiToolbarStateService } from './_state/fiyat-listesi-toolbar.state.service';
import { FIYAT_LISTESI_COLUMNS } from './_factory/fiyat-listesi.column';
import { FiyatListesiToolbarFactory } from './_factory/fiyat-listesi-toolbar.factory';
import { FiyatListesiService } from '../../../../libs/core/api/fiyat-listesi.service';

@Component({
  selector: 'app-fiyat-listesi',
  standalone: false,
  templateUrl: './fiyat-listesi.component.html',
  styleUrl: './fiyat-listesi.component.scss',
})
export class FiyatListesiComponent implements OnInit {
  actions: PageAction[] = [
    // {
    //   label: 'Geri Dön',
    //   icon: 'bi bi-arrow-left',
    //   variant: 'default',
    //   command: () => this.back()
    // },
    {
      label: "Excel'e Aktar",
      icon: 'bi bi-file-earmark-excel',
      variant: 'success',
      command: () => this.exportExcel()
    },
    {
      label: 'PDF',
      icon: 'bi bi-file-earmark-pdf',
      variant: 'danger',
      command: () => this.exportPdf()
    },
    // {
    //   label: 'Revizyon Oluştur',
    //   icon: 'bi bi-files',
    //   variant: 'default',
    //   command: () => this.createRevision()
    // },
    {
      label: 'Fiyatı Kopyala ',
      icon: 'bi bi-copy',
      variant: 'primary',
      command: () => this.addStokItem()
    }
  ];

  cards: any[] = [
    {
      title: 'Toplam Ürün',
      value: 0,
      description: 'Fiyatlandırılan aktif ürün ve varyasyon sayısı',
      icon: 'bi bi-box-seam',
      iconColor: '#2563eb',
      iconBackground: '#eff6ff'
    },
    {
      title: 'Toplam Malzeme Maliyeti',
      value: '₺0',
      description: 'Tüm ürünlerin toplam direkt malzeme maliyeti',
      icon: 'bi bi-layers',
      iconColor: '#16a34a',
      iconBackground: '#f0fdf4'
    },
    {
      title: 'Toplam Sabit Gider',
      value: '₺0',
      description: 'Üretime dağıtılan aylık genel giderler',
      icon: 'bi bi-building',
      iconColor: '#9333ea',
      iconBackground: '#faf5ff'
    },
    {
      title: 'Toplam Üretim Maliyeti',
      value: '₺0',
      description: 'Malzeme, işçilik ve genel gider dahil toplam maliyet',
      icon: 'bi bi-graph-up-arrow',
      iconColor: '#ea580c',
      iconBackground: '#fff7ed'
    }
  ];
  items: any[] = []

  exportExcel() { }
  exportPdf() { }
  addStokItem() { }









  isLoading: any;

  rowData: any[] = [];
  private gridApi!: GridApi<any>;
  selectedItem: any | null = null;

  @Input() activeTab!: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['activeTab'] && !changes['activeTab'].firstChange) {
      this.onTabChanged(this.activeTab);
    }
  }

  constructor(
    public host: ToolbarHostService,
    public _fiyatListesiToolbarStateService: FiyatListesiToolbarStateService,
    private tabService: TabService,
    private fiyatListesiTypeService: FiyatListesiService,
  ) { }



  async ngOnInit() {

    const active = this.tabService.activeTab();

    if (active.context?.pageActiveTab) {
      this.activeTab = active.context.pageActiveTab;
    }
    const ctx = this._fiyatListesiToolbarStateService.ctx;
    ctx.onTabActivated = (tabId: string) => {
      this.onTabChanged(tabId as any);
    };
    ctx.headerActions = {
      // refresh: () => this.loadPage(ctx.pagination!.page),
      refresh: async () => {
        this.tabService.updateGridState(this.gridKey, null as any);
        this.loadPage(1, true);
      },
      firstPage: () => this.loadPage(1),
      prevPage: () => this.loadPage(ctx.pagination!.page - 1),
      nextPage: () => this.loadPage(ctx.pagination!.page + 1),
      lastPage: () => this.loadPage(ctx.pagination!.totalPages),
      goToPage: (p: number) => this.loadPage(p),
      new: () => this.add(),
      edit: () => this.update(),
      delete: () => this.deleteSelected(),

    };
    this.host.setHeaderToolbar(FiyatListesiToolbarFactory.grid(this._fiyatListesiToolbarStateService.ctx));







    const response: any = await this.fiyatListesiTypeService.getSalesList();
    const kpiCards: any = await this.fiyatListesiTypeService.getKpiCards();
    this.cards = [

      {
        title: 'Toplam Ürün',
        value: kpiCards.toplamUrun,
        description: 'Fiyatlandırılan aktif ürün ve varyasyon sayısı',
        icon: 'bi bi-box-seam',
        iconColor: '#2563eb',
        iconBackground: '#eff6ff'
      },
      {
        title: 'Toplam Malzeme Maliyeti',
        value: this.formatMoney(kpiCards.toplamMalzemeMaliyeti),
        description: 'Tüm ürünlerin toplam direkt malzeme maliyeti',
        icon: 'bi bi-layers',
        iconColor: '#16a34a',
        iconBackground: '#f0fdf4'
      },
      {
        title: 'Toplam Gider Tutarı',
        value: this.formatMoney(kpiCards.toplamGider),
        description: 'Üretime dağıtılan aylık genel giderler',
        icon: 'bi bi-building',
        iconColor: '#9333ea',
        iconBackground: '#faf5ff'
      },
      {
        title: 'Toplam Üretim Maliyeti',
        value:this.formatMoney(kpiCards.toplamUretimGideri),
        description: 'Malzeme, işçilik ve genel gider dahil toplam maliyet',
        icon: 'bi bi-graph-up-arrow',
        iconColor: '#ea580c',
        iconBackground: '#fff7ed'
      }










    ];
    // this.items = [
    //   {
    //     label: 'Toplam Direkt Maliyet',
    //     value: response.summary.totalDirectCost
    //   },
    //   {
    //     label: 'Toplam Gider',
    //     value: response.summary.totalExpense
    //   },
    //   {
    //     label: 'Toplam Maliyet',
    //     value: response.summary.totalCost
    //   },
    //   {
    //     label: 'Toplam Net Kar',
    //     value: response.summary.totalNetProfit,
    //     highlight: true
    //   }
    // ];





  }
formatMoney(value: number): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' ₺';
}


  async loadPage(page: number, forceReload = false) {

    const ctx = this._fiyatListesiToolbarStateService.ctx;
    const p = ctx.pagination!;
    const tab = this.activeTab;

    p.page = page;

    const cache = this.getGridCache();

    // 🔥 CACHE SADECE 1. SAYFA
    if (!forceReload && page === 1 && cache?.rows) {

      this.rowData = cache.rows;
      p.totalPages = cache.totalPages!;
      p.totalCount = cache.totalCount!;
      return;
    }

    // this.isLoading = true;

    try {
      const res:any = await this.fiyatListesiTypeService.getSalesList();
      this.rowData = res.items;



      setTimeout(() => {
        this.selectFirstRow();
      }, 0);

    } finally {
      this.isLoading = false;
    }
  }

  add() {
    const currentTabId = this.tabService.activeTabId(); // 🔥 aktif tab
    const href = `/features/stock-group/stock-group-create`;
    this.tabService.openTab({
      id: href,
      title: `İşçilik Oluştur`,
      href,
      closable: true,
      dirty: false
    });
  }
  update() {
    this.selectedItem
    const currentTabId = this.tabService.activeTabId(); // 🔥 aktif tab
    const row = this.selectedItem;
    if (!row) return;


  }
  async deleteSelected() {

  }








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



  async getList(params: GridReadyEvent<any>) {
    this.gridApi = params.api;

    this.gridApi.setGridOption(
      'columnDefs',
      FIYAT_LISTESI_COLUMNS
    );



    // 🔥 CACHE VAR MI?
    const cache = this.getGridCache();

    if (cache?.rows) {
      this.rowData = cache.rows;
      const ctx = this._fiyatListesiToolbarStateService.ctx;
      ctx.pagination!.page = 1;
      ctx.pagination!.totalCount = cache.totalCount ?? 0;
      ctx.pagination!.totalPages = cache.totalPages ?? 1;
      setTimeout(() => {
        this.selectFirstRow();
      }, 0);
      return;
    }

    this.loadPage(1);

  }


  onRowDoubleClick(event: any) {
    this.update();
  }
  onRowClicked(event: any) {
    this.selectedItem = event.data;
  }






  private selectFirstRow() {
    if (!this.gridApi) return;

    const firstNode = this.gridApi.getDisplayedRowAtIndex(0);
    if (!firstNode) return;

    firstNode.setSelected(true);
    this.selectedItem = firstNode.data;
  }
  onTabChanged(tab: any) {

    if (this.activeTab === tab) return;

    this.activeTab = tab;
    this.tabService.updateActiveTabContext({
      pageActiveTab: tab
    });





    this.loadPage(1);
  }


  private readonly TAB_STATE_KEY = 'FiyatListesi-active-tab';
  private get gridKey(): string {
    return `FiyatListesi-grid-${this.activeTab}`;
  }
  private getGridCache() {
    return this.tabService.getGridState(this.gridKey);
  }

  private setGridCache(state: Partial<GridCacheState>) {
    this.tabService.updateGridState(this.gridKey, state);
  }



}
