import { Component } from '@angular/core';
import { GiderDagitimiService } from '../../../../libs/core/api/gider-dagitimi.service';

@Component({
  selector: 'app-maliyet-dagilimi',
  standalone: false,
  templateUrl: './maliyet-dagilimi.component.html',
  styleUrl: './maliyet-dagilimi.component.scss',
})
export class MaliyetDagilimiComponent {



  actions: any[] = [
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
    // {
    //   label: 'Kaydet ',
    //   icon: 'bi bi-check-lg',
    //   variant: 'primary',
    //   command: () => this.addStokItem()
    // }
  ];

  cards: any = [];
  items: any = [];
  sabitGiderler: any = [];
  degiskenGiderler: any = [];
  enerjiGiderleri: any = [];
  giderler: any = [];
  giderDagitimlari: any = [];
  giderKpiCard: any = [];
  gorselAnalizData: any = [];

  exportExcel() { }
  exportPdf() { }
  addStokItem() { }


  /** * **/ 
  constructor(private giderDagitimService: GiderDagitimiService) {


  }

  async ngOnInit() {
    this.giderler = await this.giderDagitimService.getAllGiderler();
    this.giderKpiCard = await this.giderDagitimService.getGiderKpiCard();
    const body = {
      yillikSirketCirosu: Number(this.yillikCiro.replace(/\D/g, '')),
      ortalamaPersonelMaasi: Number(this.ortalamaPersonelMaasi.replace(/\D/g, ''))
    };

    this.giderDagitimlari = await this.giderDagitimService.getGiderDagilimlari(body);

    this.gorselAnalizData = [this.giderDagitimlari.giderDagitimlari, this.giderKpiCard]

    this.cards = [

      {
        title: 'Toplam Sabit Gider',
        value: this.giderKpiCard.toplamGenelGider.toLocaleString('tr-TR', {
          style: 'currency',
          currency: 'TRY'
        }),
        description: 'Toplam 17.48% gider oranı',
        icon: 'bi bi-pie-chart',
        iconColor: '#2563eb',
        iconBackground: '#eff6ff'
      },
      {
        title: 'Toplam Enerji Gider',
        value: this.giderKpiCard.toplamEnerjiGideri.toLocaleString('tr-TR', {
          style: 'currency',
          currency: 'TRY'
        }),
        description: 'Toplam 17.48% gider oranı',
        icon: 'bi bi-pie-chart',
        iconColor: '#2563eb',
        iconBackground: '#eff6ff'
      },

      {
        title: 'Toplam Gider',
        value: this.giderKpiCard.toplamGider.toLocaleString('tr-TR', {
          style: 'currency',
          currency: 'TRY'
        }),
        description: 'Toplam 17.48% gider oranı',
        icon: 'bi bi-graph-up-arrow',
        iconColor: '#2563eb',
        iconBackground: '#eff6ff'
      }
    ];

    this.hesaplaGiderDagilimlari();

  }


  formatMoney(value: number): string {
    return value.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' ₺';
  }


  yillikCiro: string = '70.000.000 ₺';

  ortalamaPersonelMaasi: string = '150.000 ₺';

  formatCurrency(event: Event, field: 'ciro' | 'maas') {

    const input = event.target as HTMLInputElement;

    // Kullanıcının yazdığı metinden sadece rakamları al
    const digits = input.value.replace(/\D/g, '');

    const formatted = digits
      ? Number(digits).toLocaleString('tr-TR') + ' ₺'
      : '';

    if (field === 'ciro') {
      this.yillikCiro = formatted;
      input.value = formatted;
    } else {
      this.ortalamaPersonelMaasi = formatted;
      input.value = formatted;
    }

    // İmleci ₺ işaretinden önceye taşı
    const cursor = formatted.length - 2;
    setTimeout(() => {
      input.setSelectionRange(cursor, cursor);
    });

    this.onValueChange();
  }




  async hesaplaGiderDagilimlari() {
    const body = {
      yillikSirketCirosu: Number(this.yillikCiro.replace(/\D/g, '')),
      ortalamaPersonelMaasi: Number(this.ortalamaPersonelMaasi.replace(/\D/g, ''))
    };

    this.giderDagitimlari = await this.giderDagitimService.getGiderDagilimlari(body);
    this.gorselAnalizData = [this.giderDagitimlari.giderDagitimlari, this.giderKpiCard]
  }




  async onValueChange() {

    const body = {
      yillikSirketCirosu: Number(
        this.yillikCiro.replace(/\D/g, '')
      ),
      ortalamaPersonelMaasi: Number(
        this.ortalamaPersonelMaasi.replace(/\D/g, '')
      )
    };

    this.giderDagitimlari =
      await this.giderDagitimService.getGiderDagilimlari(body);

    this.gorselAnalizData = [
      this.giderDagitimlari.giderDagitimlari,
      this.giderKpiCard
    ];
  }

}
