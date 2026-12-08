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
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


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

  } | null = null;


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
  parameterForm: any

  constructor(private giderDagitimService: GiderDagitimiService, private authService: AuthService, private fb: FormBuilder) {
    this.parameterForm = this.fb.group({

      group: ['Kabin', Validators.required],

      // Model ve tipler
      kabinTypeId: [1],
      suspensionTypeId: [1],
      makineSasesiTypeId: [1],
      agirlikSasesiTypeId: [1],
      askiTipi: ['2/1'],
      motorTypeId: [1],
      frenTypeId: [1],
      hidrolikTamponTypeId: [1],
      poliuretanTamponTypeTypeId: [1],
      kasnakTypeId: [1],
      tekerlekliPatenTypeId: [1],

      // Teknik parametreler
      capacity: [800, Validators.required],
      width: [1340, Validators.required],
      depth: [1520, Validators.required],
      height: [2380, Validators.required],
      rayArasi: [1100, Validators.required],

      doorWidth: [900],
      doorHeight: [2100],

      kasnakCap: [320],
      kasnakKonumu: ['Üst'],
      makineDairesiVarMi: ['Evet'],

      kuyuGenisligi: [2000],
      kuyuDerinligi: [1800],

      // Kapı ve buton parametreleri
      floorCount: [2],
      panelSayisi: ['2 Panel'],
      yon: ['Teleskobik'],
      kaplama: ['Satine Paslanmaz'],
      kapiTipi: ['en81-20'],
      fotoselVarmi: ['YOK'],
      machineCostPerHour: [2000]

    });
  }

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























  /* ==============================================
     PARAMETRİK MALİYET MODALI
  ============================================== */

  parameterModalVisible = false;

  selectedParameterProduct: AylikPlanVeKarlilikItem | null = null;

  // Örnek seçenekler.
  // Gerçek model ve ID bilgileri API'den getirilmeli.
  readonly parameterModels = [
    { id: 1, name: 'Beluga Model' },
    { id: 2, name: 'Satine Paslanmaz Model' },
    { id: 3, name: 'Lagos Model' },
    { id: 4, name: 'Orfoz Model' },
    { id: 5, name: 'Javo Model' },
    { id: 6, name: 'Litrinos Model' },
  ];
  readonly suspensionTypes = [
    { id: 1, name: 'Direk Askı' },
    { id: 2, name: 'P Plakalı' },
    { id: 3, name: 'Çapraz' },
    { id: 4, name: 'Ray Ekseninde' },
  ];
  readonly agirlikSasesiTypes = [
    { id: 1, name: '1/1 Tek Sıra' },
    { id: 2, name: '1/1 Çift Sıra' },
    { id: 3, name: '2/1 Tek Sıra' },
    { id: 4, name: '2/1 Çift Sıra' },
    { id: 5, name: '2/1 Duble Tek Sıra' },
    { id: 6, name: '2/1 Duble Çift Sıra' },
  ];
  readonly makineSasesiTypes = [
    { id: 1, name: "Ray'a Bağlı" },
    { id: 2, name: 'Duvardan Şase' },
    { id: 4, name: 'Ağırlık Arkada Duvardan Şase' },
  ];
  readonly regulatorTypes = [
    { id: 1, name: "Y-OSG10 (1 m/sn)" },
  ];
  readonly motorTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly frenTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly hidrolikTamponTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly poliuretanTamponTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly tekerlekliPatenTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly kasnakTypes = [
    { id: 1, name: "Standart" },
  ];
  readonly parameterGroups = [
    'Kabin',
    'Kapı',
    'Buton',
    'Süspansiyon',
    'Kasnak',
    'Motor',
    'Regülatör',
    'Makine Şasesi',
    'Ağırlık Şasesi',
    'Fren'
  ];

  private createParameterForm(): FormGroup {
    return this.fb.group({

      group: ['Kabin', Validators.required],

      kabinTypeId: [1],
      suspensionTypeId: [1],
      makineSasesiTypeId: [1],
      agirlikSasesiTypeId: [1],
      askiTipi: ['2/1'],
      motorTypeId: [1],
      frenTypeId: [1],
      hidrolikTamponTypeId: [1],
      poliuretanTamponTypeTypeId: [1],
      kasnakTypeId: [1],
      tekerlekliPatenTypeId: [1],

      capacity: [800, [Validators.required, Validators.min(1)]],
      width: [1340, [Validators.required, Validators.min(1)]],
      depth: [1520, [Validators.required, Validators.min(1)]],
      height: [2380, [Validators.required, Validators.min(1)]],
      rayArasi: [1100, [Validators.required, Validators.min(1)]],

      doorWidth: [900],
      doorHeight: [2100],

      kasnakCap: [320],
      kasnakKonumu: ['Üst'],
      makineDairesiVarMi: ['Evet'],

      kuyuGenisligi: [2000],
      kuyuDerinligi: [1800],

      floorCount: [2],
      panelSayisi: ['2 Panel'],
      yon: ['Teleskobik'],
      kaplama: ['Satine Paslanmaz'],
      kapiTipi: ['en81-20'],
      fotoselVarmi: ['YOK'],
      machineCostPerHour: [2000]

    });
  }

  // Modali aç
  openParameterModal(item?: AylikPlanVeKarlilikItem): void {

    this.selectedParameterProduct = item ?? null;

    this.parameterForm.reset({
      group: item?.urunGrubuAdi || 'Kabin',

      kabinTypeId: item?.urunGrubuAdi === 'Kabin'
        ? (item.urunType || 1)
        : 1,

      suspensionTypeId: 1,
      makineSasesiTypeId: 1,
      agirlikSasesiTypeId: 1,
      askiTipi: '2/1',
      motorTypeId: 1,
      frenTypeId: 1,
      hidrolikTamponTypeId: 1,
      poliuretanTamponTypeTypeId: 1,
      kasnakTypeId: 1,
      tekerlekliPatenTypeId: 1,

      capacity: 800,
      width: 1340,
      depth: 1520,
      height: 2380,
      rayArasi: 1100,

      doorWidth: 900,
      doorHeight: 2100,

      kasnakCap: 320,
      kasnakKonumu: 'Üst',
      makineDairesiVarMi: 'Evet',

      kuyuGenisligi: 2000,
      kuyuDerinligi: 1800,

      floorCount: 2,
      panelSayisi: '2 Panel',
      yon: 'Teleskobik',
      kaplama: 'Satine Paslanmaz',
      kapiTipi: 'en81-20',
      fotoselVarmi: 'YOK',
      machineCostPerHour: 2000
    });

    this.parameterModalVisible = true;
  }

  // Modalı kapat
  closeParameterModal(): void {
    this.parameterModalVisible = false;
  }

  // Seçili ürün grubu
  get parameterGroup(): string {
    return this.parameterForm.get('group')?.value || 'Kabin';
  }

  // API isteği için veri hazırla
  buildParameterPayload(): Record<string, unknown> {

    const v = this.parameterForm.getRawValue();

    const common = {
      Capacity: Number(v.capacity),
      Width: Number(v.width),
      Depth: Number(v.depth),
      Height: Number(v.height),
      RayArasi: Number(v.rayArasi),

      DoorWidth: Number(v.doorWidth),
      DoorHeight: Number(v.doorHeight),

      KasnakCap: Number(v.kasnakCap),
      KasnakKonumu: v.kasnakKonumu,
      MakineDairesiVarMi: v.makineDairesiVarMi,

      KuyuGenisligi: Number(v.kuyuGenisligi),
      KuyuDerinligi: Number(v.kuyuDerinligi)
    };

    switch (v.group) {

      case 'Kabin':
        return {
          KabinTypeId: Number(v.kabinTypeId),
          ...common
        };

      case 'Kapı':
        return {
          DoorCategory: 1,
          ...common,
          PanelSayisi: v.panelSayisi,
          Yon: v.yon,
          Kaplama: v.kaplama,
          KapiTipi: v.kapiTipi,
          FotoselVarmi: v.fotoselVarmi,
          MachineCostPerHour: Number(v.machineCostPerHour)
        };

      case 'Buton':
        return {
          ButonTypeId: 1,
          FloorCount: Number(v.floorCount),
          ...common
        };

      case 'Süspansiyon':
        return {
          SuspensionTypeId: Number(v.suspensionTypeId),
          AskiTipi: v.askiTipi,
          ...common
        };
      case 'Makine Şasesi':
        return {
          MakineSasesiTypeId: Number(v.makineSasesiTypeId),
          AskiTipi: v.askiTipi,
          ...common
        };
      case 'Agırlık Şasesi':
        return {
          AgirlikSasesiTypeId: Number(v.agirlikSasesiTypeId),
          AskiTipi: v.askiTipi,
          ...common
        };

      case 'Motor':
        return {
          MotorTypeId: Number(v.motorTypeId),
          ...common
        };
      case 'Fren':
        return {
          FrenTypeId: Number(v.frenTypeId),
          ...common
        };
      case 'Hidrolik Tampon':
        return {
          HidrolikTamponTypeId: Number(v.hidrolikTamponTypeId),
          ...common
        };
      case 'Poliüretan Tampon':
        return {
          PoliuretanTamponTypeId: Number(v.poliuretanTamponTypeId),
          ...common
        };
      case 'Tekerlekli Paten':
        return {
          TekerlekliPatenTypeId: Number(v.tekerlekliPatenTypeId),
          ...common
        };
      case 'Kasnak':
        return {
          KasnakTypeId: Number(v.kasnakTypeId),
          ...common
        };



      default:
        return common;
    }
  }

  // Modalın hesapla butonu
  submitParameterCalculation(): void {

    if (this.parameterForm.invalid) {
      this.parameterForm.markAllAsTouched();
      return;
    }

    const payload = this.buildParameterPayload();

    console.log('Parametrik maliyet isteği:', payload);

    // Gerçek API çağrısı burada bağlanacak.
  }



}