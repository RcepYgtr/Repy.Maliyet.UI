import { Component, OnInit } from '@angular/core';
import { GiderDagitimiService } from '../../../../libs/core/api/gider-dagitimi.service';

@Component({
  selector: 'app-gider-havuzlari-ve-dagitim-anahtarlari',
  standalone: false,
  templateUrl: './gider-havuzlari-ve-dagitim-anahtarlari.component.html',
  styleUrl: './gider-havuzlari-ve-dagitim-anahtarlari.component.scss',
})
export class GiderHavuzlariVeDagitimAnahtarlariComponent implements OnInit {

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
  // cards = [
  //   {
  //     title: 'Toplam Sabit Gider',
  //     value: '₺1.250.000,00',
  //     description: 'Üretimden bağımsız genel işletme giderleri',
  //     icon: 'bi bi-database',
  //     iconColor: '#2563eb',
  //     iconBackground: '#eff6ff'
  //   },
  //   {
  //     title: 'Toplam Değişken Gider',
  //     value: '₺680.000,00',
  //     description: 'Üretim miktarına bağlı değişen maliyetler',
  //     icon: 'bi bi-pie-chart',
  //     iconColor: '#2563eb',
  //     iconBackground: '#eff6ff'
  //   },
  //   {
  //     title: 'Dağıtım Anahtarı',
  //     value: 'Ciro Payı',
  //     description: 'Gider dağıtımında kullanılan hesaplama yöntemi',
  //     icon: 'bi bi-key',
  //     iconColor: '#2563eb',
  //     iconBackground: '#eff6ff'
  //   },
  //   {
  //     title: 'Toplam Dağıtılan Gider',
  //     value: '₺1.930.000,00',
  //     description: 'Ürün gruplarına yansıtılan toplam gider tutarı',
  //     icon: 'bi bi-graph-up-arrow',
  //     iconColor: '#2563eb',
  //     iconBackground: '#eff6ff'
  //   }
  // ];

  cards:any=[]


  /**
   *
   */
  constructor(private giderDagitimService: GiderDagitimiService) {

  }

  dashboard: any = [];
  giderHavuzlari: any = [];
  giderGRupBazliDagitim: any = [];
  giderKpiCards: any = [];
async ngOnInit() {

  this.dashboard =await this.giderDagitimService.getAll();

  this.giderHavuzlari =await this.giderDagitimService.getGiderHavuzlari();
  this.giderGRupBazliDagitim =await this.giderDagitimService.getGrupBazliDagitim();
  this.giderKpiCards =await this.giderDagitimService.getKpiCards();
  console.log("CARDS",this.giderKpiCards);

  this.cards = [
    {
      title: 'Toplam Sabit Gider',
      value: this.giderKpiCards.toplamSabitGider.toLocaleString('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }),
      description: 'Üretimden bağımsız genel işletme giderleri',
      icon: 'bi bi-database',
      iconColor: '#2563eb',
      iconBackground: '#eff6ff'
    },
    {
      title: 'Toplam Değişken Gider',
      value: this.giderKpiCards.toplamDegiskenGider.toLocaleString('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }),
      description: 'Üretim miktarına bağlı değişen maliyetler',
      icon: 'bi bi-pie-chart',
      iconColor: '#2563eb',
      iconBackground: '#eff6ff'
    },
    {
      title: 'Dağıtım Anahtarı',
      value: this.giderKpiCards.dagitimAnahtari,
      description: 'Gider dağıtımında kullanılan hesaplama yöntemi',
      icon: 'bi bi-key',
      iconColor: '#2563eb',
      iconBackground: '#eff6ff'
    },
    {
      title: 'Toplam Dağıtılan Gider',
      value: this.giderKpiCards.toplamGider.toLocaleString('tr-TR', {
        style: 'currency',
        currency: 'TRY'
      }),
      description: 'Ürün gruplarına yansıtılan toplam gider tutarı',
      icon: 'bi bi-graph-up-arrow',
      iconColor: '#2563eb',
      iconBackground: '#eff6ff'
    }
  ];
}


  exportExcel() { }
  exportPdf() { }
  addStokItem() { }










}
