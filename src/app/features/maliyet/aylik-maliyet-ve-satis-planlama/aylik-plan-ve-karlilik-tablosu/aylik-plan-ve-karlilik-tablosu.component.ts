import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';

import {
  GiderDagitimiService
} from '../../../../../libs/core/api/gider-dagitimi.service';

import {
  AylikGiderTablosuComponent
} from '../aylik-gider-tablosu/aylik-gider-tablosu.component';
import { AuthService } from '../../../../../libs/core/auth/auth.service';


// ======================================================
// MODELLER
// ======================================================

export interface UrunOzellikDto {

  ad: string;

  deger: string;

  aciklama?: string | null;

}


export interface AylikPlanVeKarlilikItem {

  id: number;
  kod: string;
  ad: string;


  // =====================================================
  // SATIŞ
  // =====================================================

  beklenenSatisAdedi: number;

  gerceklesenSatisAdedi: number;

  kalanSatisAdedi: number;

  hedefGerceklesmeOrani: number;

  satisAdediSapmasi: number;

  satisSapmaOrani: number;

  birimSatisFiyati: number;

  gerceklesenCiro: number;

  ciroOrani: number;


  // =====================================================
  // PLANLANAN MALİYET
  // =====================================================

  malzemeMaliyeti: number;

  iscilikMaliyeti: number;

  digerDegiskenMaliyet: number;

  degiskenMaliyet: number;

  uruneDusenGider: number;

  alanBazliUruneDusenGider: number;

  standartGiderAdet: number;

  toplamSabitGider: number;

  standartMaliyet: number;

  dengelenmisStandartMaliyet: number;


  // =====================================================
  // GERÇEKLEŞEN MALİYET
  // =====================================================

  gerceklesenIscilikMaliyeti: number;

  gerceklesenSabitGiderAdet: number;

  gerceklesenBirimMaliyet: number;

  birimMaliyetSapmasi: number;

  birimMaliyetSapmaOrani: number;

  gerceklesenBirimKar: number;


  // =====================================================
  // KATKI
  // =====================================================

  birimKatki: number;

  katkiMarji: number;

  planlananToplamKatki: number;

  toplamKatki: number;

  katkiSapmasi: number;


  // =====================================================
  // BAŞABAŞ
  // =====================================================

  basabasAdedi: number;

  basabasFarki: number;

  giderKarsilamaOrani: number;


  // =====================================================
  // SONUÇ
  // =====================================================

  planlananAylikSonuc: number;

  aylikSonuc: number;

  sonucSapmasi: number;


  // =====================================================
  // MALİYET DENGELEME
  // =====================================================

  dagitilanMaliyet: number;

  alinanMaliyet: number;


  // =====================================================
  // DURUM
  // =====================================================

  durum: string;


  // =====================================================
  // ÜRÜN
  // =====================================================

  fabrikaTuru: number;

  urunGrubuId: number;

  urunGrubuAdi: string;

  calisanSayisi: number;

  alan: number;

  urunType: number;

  ozellikler: UrunOzellikDto[];
}


type EditableField =
  'beklenenSatisAdedi'
  |
  'gerceklesenSatisAdedi'
  |
  'birimSatisFiyati'
  |
  'calisanSayisi'
  |
  'alan';

type AylikMaliyetBolumu =
  | 'sirketCirosu'
  | 'ortalamaMaas'
  | 'satis'
  | 'giderler'
  | 'planlananMaliyet'
  | 'gerceklesenMaliyet'
  | 'katki'
  | 'basabas'
  | 'aylikSonuc'
  | 'giderDagitimi';
// ======================================================
// COMPONENT
// ======================================================

@Component({
  selector: 'app-aylik-plan-ve-karlilik-tablosu',
  standalone: false,
  templateUrl: './aylik-plan-ve-karlilik-tablosu.component.html',
  styleUrl: './aylik-plan-ve-karlilik-tablosu.component.scss'
})
export class AylikPlanVeKarlilikTablosuComponent {
  /*
   * Hangi alanı hangi roller görebilir?
   *
   * Burayı değiştirerek bütün ekranın
   * rol yetkisini yönetebiliriz.
   */
private readonly goruntulemeRolleri:
  Record<AylikMaliyetBolumu, string[]> = {

  sirketCirosu: [
    'Admin',
    'Muhasebe'
  ],

  ortalamaMaas: [
    'Admin',
    'Muhasebe'
  ],

  satis: [
    'Admin',
    'Muhasebe',
    'Satış/Pazarlama'
  ],

  giderler: [
    'Admin',
    'Muhasebe'
  ],

  planlananMaliyet: [
    'Admin',
    'Muhasebe'
  ],

  gerceklesenMaliyet: [
    'Admin',
    'Muhasebe'
  ],

  katki: [
    'Admin',
    'Muhasebe',
    'Satış/Pazarlama'
  ],

  basabas: [
    'Admin',
    'Muhasebe',
    'Satış/Pazarlama'
  ],

  aylikSonuc: [
    'Admin',
    'Muhasebe'
  ],

  giderDagitimi: [
    'Admin',
    'Muhasebe'
  ]
};

  // ====================================================
  // INPUT / OUTPUT
  // ====================================================

  @Input()
  items: AylikPlanVeKarlilikItem[] =
    [];


  @Output()
  rowSaved =
    new EventEmitter<void>();


  // ====================================================
  // VIEW
  // ====================================================

  @ViewChildren('editInput') editInputs!: QueryList<ElementRef<HTMLInputElement>>;


  @ViewChild(AylikGiderTablosuComponent) giderModal?: AylikGiderTablosuComponent;


  // ====================================================
  // EDIT
  // ====================================================

  editingCell: { row: number; field: EditableField; } | null = null;


  private originalValues: {

    beklenenSatisAdedi: number;

    gerceklesenSatisAdedi: number;

    birimSatisFiyati: number;
    calisanSayisi: number;
    alan: number;

  } | null =
    null;


  private saveTimer: ReturnType<typeof setTimeout> | null = null;


  private isSaving = false;


  // ====================================================
  // TREE
  // ====================================================

  expandedRowIndex: number | null = null;


  // ====================================================
  // GİDER MODAL DATA
  // ====================================================

  giderler: any = null;


  constructor(private giderDagitimService: GiderDagitimiService, private authService: AuthService,) { }

  canView(allowedRoles: string[]): boolean {
    return allowedRoles.some(
      role => this.authService.hasRole(role)
    );
  }
  canViewRoles(
    roles: string[] | undefined
  ): boolean {

    if (!roles || roles.length === 0) {
      return true;
    }

    return roles.some(
      role =>
        this.authService.hasRole(role)
    );
  }
  // ====================================================
  // FORMAT MONEY
  // ====================================================

  formatMoney(value: number | null | undefined): string {

    const numericValue =
      Number(
        value ?? 0
      );


    if (
      !Number.isFinite(
        numericValue
      )
    ) {

      return '0,00 ₺';

    }


    return numericValue
      .toLocaleString(
        'tr-TR',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }
      )
      +
      ' ₺';

  }


  // ====================================================
  // TREE
  // ====================================================

  toggleRow(index: number, event?: MouseEvent): void {

    event?.stopPropagation();


    this.expandedRowIndex =
      this.expandedRowIndex === index
        ? null
        : index;

  }


  isExpanded(index: number): boolean {

    return (
      this.expandedRowIndex === index
    );

  }


  // ====================================================
  // EDIT BAŞLAT
  // ====================================================

  startEdit(row: number, field: EditableField, event: MouseEvent): void {

    event.stopPropagation();


    const item =
      this.items[row];


    if (!item) {

      return;

    }


    this.editingCell =
    {
      row,
      field
    };


    this.originalValues =
    {
      beklenenSatisAdedi:
        Number(
          item.beklenenSatisAdedi ?? 0
        ),

      gerceklesenSatisAdedi:
        Number(
          item.gerceklesenSatisAdedi ?? 0
        ),

      birimSatisFiyati:
        Number(
          item.birimSatisFiyati ?? 0
        ),
      calisanSayisi:
        Number(
          item.calisanSayisi ?? 0
        ),
      alan:
        Number(
          item.alan ?? 0
        )
    };


    setTimeout(
      () => {

        const input =
          this.editInputs
            ?.last
            ?.nativeElement;


        input?.focus();

        input?.select();

      },
      0
    );

  }


  // ====================================================
  // INPUT DEĞİŞTİ
  // ====================================================

  onInputChange(row: number): void {

    /*
     * Kullanıcının yazmayı bitirmesini çok kısa bekliyoruz.
     *
     * Örneğin 150000 yazarken:
     *
     * 1
     * 15
     * 150
     * 1500...
     *
     * her rakam için API çağrılmaz.
     */

    if (
      this.saveTimer
    ) {

      clearTimeout(
        this.saveTimer
      );

    }


    this.saveTimer =
      setTimeout(
        () => {

          void this.saveIfChanged(
            row
          );

        },
        300
      );

  }


  // ====================================================
  // EDIT BİTİR
  // ====================================================

  async stopEdit(): Promise<void> {

    if (
      !this.editingCell
    ) {

      return;

    }


    const row =
      this.editingCell.row;


    this.editingCell =
      null;


    /*
     * Bekleyen debounce varsa iptal et.
     * Blur olduğunda hemen kaydet.
     */

    if (
      this.saveTimer
    ) {

      clearTimeout(
        this.saveTimer
      );

      this.saveTimer =
        null;

    }


    await this.saveIfChanged(
      row
    );


    this.originalValues =
      null;

  }


  // ====================================================
  // DIŞARI TIKLAYINCA KAPAT
  // ====================================================

  @HostListener('document:click')
  closeEditor(): void {

    void this.stopEdit();

  }


  // ====================================================
  // DEĞİŞİKLİK VAR MI
  // ====================================================

  private hasRowChanged(row: number): boolean {

    const item =
      this.items[row];


    if (
      !item
      ||
      !this.originalValues
    ) {

      return false;

    }


    return (

      Number(
        item.beklenenSatisAdedi ?? 0
      )
      !==
      this.originalValues
        .beklenenSatisAdedi

      ||

      Number(
        item.gerceklesenSatisAdedi ?? 0
      )
      !==
      this.originalValues
        .gerceklesenSatisAdedi

      ||
      Number(
        item.calisanSayisi ?? 0
      )
      !==
      this.originalValues
        .calisanSayisi

      ||

      Number(
        item.birimSatisFiyati ?? 0
      )
      !==
      this.originalValues
        .birimSatisFiyati

    );

  }


  // ====================================================
  // DEĞİŞTİYSE KAYDET + YENİDEN HESAPLAT
  // ====================================================

  private async saveIfChanged(row: number): Promise<void> {

    if (
      !this.hasRowChanged(row)
    ) {

      return;

    }


    /*
     * Önceki kayıt devam ediyorsa
     * biraz sonra tekrar dene.
     */

    if (
      this.isSaving
    ) {

      this.saveTimer =
        setTimeout(
          () => {

            void this.saveIfChanged(
              row
            );

          },
          200
        );


      return;

    }


    const item =
      this.items[row];


    if (!item) {

      return;

    }


    this.isSaving =
      true;


    try {

      await this.giderDagitimService
        .update(
          {
            id:
              item.id,

            beklenenSatisAdedi:
              Number(
                item.beklenenSatisAdedi ?? 0
              ),

            gerceklesenSatisAdedi:
              Number(
                item.gerceklesenSatisAdedi ?? 0
              ),

            birimSatisFiyati:
              Number(
                item.birimSatisFiyati ?? 0
              ),

            /*
             * Backend update modelinde bulunduğu için
             * mevcut değer gönderiliyor.
             */
            calisanSayisi:
              Number(
                item.calisanSayisi ?? 0
              ),
            alan:
              Number(
                item.alan ?? 0
              )
          }
        );


      /*
       * Son kaydedilen değerleri yeni referans yap.
       * Aynı değer için ikinci update gitmez.
       */

      this.originalValues =
      {
        beklenenSatisAdedi:
          Number(
            item.beklenenSatisAdedi ?? 0
          ),

        gerceklesenSatisAdedi:
          Number(
            item.gerceklesenSatisAdedi ?? 0
          ),

        birimSatisFiyati:
          Number(
            item.birimSatisFiyati ?? 0
          ),
        calisanSayisi:
          Number(
            item.calisanSayisi ?? 0
          ),
        alan:
          Number(
            item.alan ?? 0
          )
      };


      /*
       * Parent:
       *
       * getPlanVeKarlilik()
       *
       * çağıracak ve tüm maliyetler
       * yeniden hesaplanacak.
       */

      this.rowSaved.emit();

    }
    catch (error) {

      console.error(
        'Ürün güncellenemedi:',
        error
      );

    }
    finally {

      this.isSaving =
        false;

    }

  }


  // ====================================================
  // DURUM CLASS
  // ====================================================

  getDurumClass(item: AylikPlanVeKarlilikItem): string {

    if (
      item.durum === 'İyi'
    ) {

      return 'status-success';

    }


    if (
      item.durum === 'Orta'
    ) {

      return 'status-warning';

    }


    return 'status-danger';

  }


  // ====================================================
  // GİDER KARŞILAMA CLASS
  // ====================================================

  getGiderKarsilamaClass(item: AylikPlanVeKarlilikItem): string {

    const oran =
      Number(
        item.giderKarsilamaOrani ?? 0
      );


    if (
      oran >= 100
    ) {

      return 'progress-success';

    }


    if (
      oran >= 80
    ) {

      return 'progress-warning';

    }


    return 'progress-danger';

  }




  // ====================================================
  // GİDER MODALI
  // ====================================================

  async openDegiskenGiderModal(): Promise<void> {

    try {

      /*
       * Giderleri sayfa açılışında gereksiz yere
       * çekmiyoruz.
       *
       * Modal açılırken DB'den güncel listeyi getir.
       */

      this.giderler =
        await this.giderDagitimService
          .getAllGiderler();


      this.giderModal
        ?.openModal();

    }
    catch (error) {

      console.error(
        'Giderler yüklenemedi:',
        error
      );

    }

  }


  // ====================================================
  // GİDER GÜNCELLENDİ
  // ====================================================

  onGiderUpdated(): void {

    /*
     * Genel gider / enerji gideri değiştiğinde
     * parent tüm maliyeti tekrar hesaplasın.
     */

    this.rowSaved.emit();

  }


  yenile() {

  }

}