import {
  Component,
  OnInit
} from '@angular/core';

import {
  GiderDagitimiService
} from '../../../../libs/core/api/gider-dagitimi.service';
import { AuthService } from '../../../../libs/core/auth/auth.service';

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
@Component({
  selector: 'app-aylik-maliyet-ve-satis-planlama',
  standalone: false,
  templateUrl: './aylik-maliyet-ve-satis-planlama.component.html',
  styleUrl: './aylik-maliyet-ve-satis-planlama.component.scss'
})
export class AylikMaliyetVeSatisPlanlamaComponent implements OnInit {
  /*
   * Hangi alanı hangi roller görebilir?
   *
   * Burayı değiştirerek bütün ekranın
   * rol yetkisini yönetebiliriz.
   */

  /*
     * Düzenleme yetkisi ayrıca tutuluyor.
     */





  // ======================================================
  // ACTIONS
  // ======================================================

  actions: any[] = [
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
    }
  ];


  // ======================================================
  // DATA
  // ======================================================

  cards: any[] = [];

  items: any[] = [];

  sabitGiderler: any[] = [];

  degiskenGiderler: any[] = [];

  enerjiGiderleri: any[] = [];

  giderler: any = null;

  giderKpiCard: any = null;

  giderDagitimlari: any = null;

  getPlanVeKarlilik: any[] = [];

  gorselAnalizData: any[] = [];


  // ======================================================
  // INPUT
  // ======================================================

  yillikCiro: string =
    '170.000.000 ₺';

  ortalamaPersonelMaasi: string =
    '150.000 ₺';


  // ======================================================
  // STATE
  // ======================================================

  loading: boolean = false;


  constructor(private authService: AuthService,
    private giderDagitimService:
      GiderDagitimiService
  ) {
  }


  // ======================================================
  // INIT
  // ======================================================

  async ngOnInit(): Promise<void> {

    await this.loadPage();
  }
  // =====================================================
  // GÖRÜNTÜLEME YETKİSİ
  // =====================================================

  canView(allowedRoles: string[]): boolean {

    return allowedRoles.some(
      role => this.authService.hasRole(role)
    );
  }
  canViewRoles(
    roles: string[] | undefined
  ): boolean {
console.log(roles);
    if (!roles || roles.length === 0) {
      return true;
    }

    return roles.some(
      role =>
        this.authService.hasRole(role)
    );
  }





  // ======================================================
  // SAYFAYI YÜKLE
  // ======================================================

  async loadPage(): Promise<void> {

    this.loading = true;

    try {

      const body = {
        yillikSirketCirosu:
          this.parseCurrency(
            this.yillikCiro
          ),

        ortalamaPersonelMaasi:
          this.parseCurrency(
            this.ortalamaPersonelMaasi
          )
      };


      const giderlerPromise =
        this.giderDagitimService
          .getAllGiderler();


      const kpiPromise =
        this.giderDagitimService
          .getGiderKpiCard();


      const planPromise =
        this.giderDagitimService
          .getPlanVeKarlilik(body);


      const results =
        await Promise.all([
          giderlerPromise,
          kpiPromise,
          planPromise
        ]);


      this.giderler =
        results[0];


      this.giderKpiCard =
        results[1];


      this.giderDagitimlari =
        results[2];


      this.getPlanVeKarlilik =
        this.giderDagitimlari?.items
        ?? [];


      this.gorselAnalizData = [
        this.getPlanVeKarlilik,
        this.giderKpiCard
      ];


      this.createCards();




    }
    catch (error) {

      console.error(
        'Sayfa verileri yüklenirken hata:',
        error
      );

    }
    finally {

      this.loading = false;

    }
  }


  // ======================================================
  // PLAN VE KARLILIK TEKRAR HESAPLA
  // ======================================================

  async hesaplaGiderDagilimlari(): Promise<void> {

    this.loading = true;

    try {

      const body = {

        yillikSirketCirosu:
          this.parseCurrency(
            this.yillikCiro
          ),

        ortalamaPersonelMaasi:
          this.parseCurrency(
            this.ortalamaPersonelMaasi
          )

      };


      const response: any =
        await this.giderDagitimService
          .getPlanVeKarlilik(body);


      this.giderDagitimlari =
        response;


      this.getPlanVeKarlilik =
        response?.items
        ?? [];


      this.gorselAnalizData = [
        this.getPlanVeKarlilik,
        this.giderKpiCard
      ];


      this.createCards();

    }
    catch (error) {

      console.error(
        'Plan ve Karlılık hesaplanırken hata:',
        error
      );

    }
    finally {

      this.loading = false;

    }
  }


  // ======================================================
  // PARA FORMATLAMA
  // ======================================================

  formatCurrency(
    event: Event,
    field: 'ciro' | 'maas'
  ): void {

    const target =
      event.target;


    if (
      !(target instanceof HTMLInputElement)
    ) {

      return;

    }


    const digits =
      target.value
        .replace(
          /\D/g,
          ''
        );


    const formatted =
      digits
        ? Number(
          digits
        )
          .toLocaleString(
            'tr-TR'
          )
        + ' ₺'
        : '';


    // ====================================================
    // DEĞERİ MODEL'E YAZ
    // ====================================================

    if (
      field === 'ciro'
    ) {

      this.yillikCiro =
        formatted;

    }
    else {

      this.ortalamaPersonelMaasi =
        formatted;

    }


    // ====================================================
    // INPUT GÖRÜNÜMÜ
    // ====================================================

    target.value = formatted;


    // ====================================================
    // CURSOR
    // ====================================================

    const cursor =
      Math.max(
        formatted.length - 2,
        0
      );


    setTimeout(
      () => {

        target.setSelectionRange(
          cursor,
          cursor
        );

      },
      0
    );


    // ====================================================
    // MALİYETİ HEMEN YENİDEN HESAPLA
    // ====================================================

    void this.hesaplaGiderDagilimlari();

  }

  // ======================================================
  // INPUT'TAN ÇIKINCA HESAPLA
  // ======================================================

  async onValueChange(): Promise<void> {

    await this.hesaplaGiderDagilimlari();
  }


  // ======================================================
  // PARA STRING -> NUMBER
  // ======================================================

  private parseCurrency(
    value: string | number | null | undefined
  ): number {

    if (
      value === null
      ||
      value === undefined
    ) {

      return 0;

    }


    return Number(

      String(value)
        .replace(
          /\D/g,
          ''
        )

    );
  }


  // ======================================================
  // MONEY FORMAT
  // ======================================================

  formatMoney(
    value: number | null | undefined
  ): string {

    const numberValue =
      Number(
        value ?? 0
      );


    return numberValue
      .toLocaleString(
        'tr-TR',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }
      )
      + ' ₺';
  }


  // ======================================================
  // KPI CARDS
  // ======================================================

  createCards(): void {

    if (!this.giderDagitimlari) {

      this.cards = [];

      return;
    }


    const data =
      this.giderDagitimlari;


    this.cards = [

      {
        title: 'Toplam Beklenen Satış',
        value:
          Number(data.toplamBeklenenSatis ?? 0)
            .toLocaleString('tr-TR')
          + ' Adet',
        description: 'Aylık planlanan satış miktarı',
        icon: 'bi bi-bullseye',
        iconColor: '#2563eb',
        iconBackground: '#eff6ff',
        sensitive: false
      },

      {
        title: 'Toplam Gerçekleşen Satış',
        value:
          Number(data.toplamGerceklesenSatis ?? 0)
            .toLocaleString('tr-TR')
          + ' Adet',
        description: 'Ay içinde gerçekleşen satış miktarı',
        icon: 'bi bi-check-circle',
        iconColor: '#16a34a',
        iconBackground: '#f0fdf4',
        sensitive: false
      },

      {
        title: 'Toplam Genel Gider',
        value: this.formatMoney(data.toplamGenelGider),
        description: 'Ürünlere dağıtılan toplam genel gider',
        icon: 'bi bi-building',
        iconColor: '#7c3aed',
        iconBackground: '#f5f3ff',
        sensitive: true
      },

      {
        title: 'Toplam Enerji Gideri',
        value: this.formatMoney(data.toplamEnerjiGideri),
        description: 'Ürünlere dağıtılan toplam enerji gideri',
        icon: 'bi bi-building',
        iconColor: '#7c3aed',
        iconBackground: '#f5f3ff',
        sensitive: true
      },

      {
        title: 'Toplam Katkı',
        value: this.formatMoney(data.toplamKatki),
        description: 'Gerçekleşen satışlardan oluşan katkı',
        icon: 'bi bi-graph-up-arrow',
        iconColor: '#0891b2',
        iconBackground: '#ecfeff',
        sensitive: true
      },

      {
        title: 'Aylık Sonuç',
        value: this.formatMoney(data.aylikSonuc),

        description:
          Number(data.aylikSonuc ?? 0) >= 0
            ? 'Aylık sonuç pozitif'
            : 'Aylık sonuç negatif',

        icon:
          Number(data.aylikSonuc ?? 0) >= 0
            ? 'bi bi-arrow-up-circle'
            : 'bi bi-arrow-down-circle',

        iconColor:
          Number(data.aylikSonuc ?? 0) >= 0
            ? '#16a34a'
            : '#dc2626',

        iconBackground:
          Number(data.aylikSonuc ?? 0) >= 0
            ? '#f0fdf4'
            : '#fef2f2',

        sensitive: true
      }

    ];
  }


  // ======================================================
  // CHILD EVENT
  // ======================================================

  async onRowSaved(): Promise<void> {

    await this
      .hesaplaGiderDagilimlari();
  }


  // ======================================================
  // ACTIONS
  // ======================================================

  exportExcel(): void {
  }


  exportPdf(): void {
  }


  addStokItem(): void {
  }

  async yenile():
    Promise<void> {

    if (
      this.loading
    ) {

      return;

    }


    await this
      .hesaplaGiderDagilimlari();

  }
}