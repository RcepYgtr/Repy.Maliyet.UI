import { AfterViewInit, Component, ElementRef, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-gorsel-analiz',
  standalone: false,
  templateUrl: './gorsel-analiz.component.html',
  styleUrl: './gorsel-analiz.component.scss',
})
export class GorselAnalizComponent implements AfterViewInit {





  @Input() items: any[] = [];

  @ViewChild('ciroChart')
  ciroChart!: ElementRef<HTMLCanvasElement>;

  @ViewChild('giderChart')
  giderChart!: ElementRef<HTMLCanvasElement>;

  @ViewChild('iscilikChart')
  iscilikChart!: ElementRef<HTMLCanvasElement>;

  private ciroChartObj?: Chart;
  private giderChartObj?: Chart;
  private iscilikChartObj?: Chart;

  private viewReady = false;

  grafikData: any[] = [];

  colors = [
    "#4A90E2",
    "#4CAF50",
    "#8E44AD",
    "#F5A623",
    "#95A5A6",
    "#E91E63",
    "#00ACC1"
  ];

  ngAfterViewInit(): void {

    this.viewReady = true;

    if (this.items[0]?.length) {
      this.createCiroCharts();
      this.createGiderCharts();
      this.createIscilikCharts();
    }

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (!this.viewReady)
      return;

    if (changes['items'] && this.items[0]?.length) {

      this.createCiroCharts();
      this.createGiderCharts();
      this.createIscilikCharts();

    }

  }







  private createCiroCharts(): void {

    const groups: any = {};

    this.items[0].forEach(item => {

      const key = item.fabrikaTuru;

      if (!groups[key]) {

        groups[key] = {

          label: item.ad === "Al-Sat Ürünler"
            ? "Al-Sat"
            : this.getFabrikaAdi(key),

          oran: 0

        };

      }

      groups[key].oran += Number(item.ciroOrani);

    });

    this.grafikData = Object.values(groups);

    this.ciroChartObj?.destroy();

    this.ciroChartObj = new Chart(this.ciroChart.nativeElement, {

      type: 'doughnut',

      data: {

        labels: this.grafikData.map((x: any) => x.label),

        datasets: [{

          data: this.grafikData.map((x: any) => x.oran),

          backgroundColor: this.colors,

          borderWidth: 0

        }]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: '72%',

        plugins: {

          legend: {

            display: false

          },

          tooltip: {

            callbacks: {

              label(context: any) {

                return `${context.label} : %${Number(context.raw).toFixed(2)}`;

              }

            }

          }

        }

      }

    });

  }

  private getFabrikaAdi(fabrika: number): string {

    switch (fabrika) {

      case 1:
        return "Kabin";

      case 2:
        return "Kapi";

      case 3:
        return "Motor";

      case 4:
        return "AlSat";

      default:
        return "Diger";

    }

  }









  toplamGenel = 0;
  toplamEnerji = 0;
  toplamGider = 0;
  private createGiderCharts(): void {

    const options = {

      responsive: true,

      maintainAspectRatio: false,

      cutout: '72%',

      plugins: {

        legend: {
          display: false
        },

        tooltip: {

          callbacks: {

            label(context: any) {

              const toplam = context.dataset.data.reduce((a: number, b: number) => a + b, 0);

              const oran = context.raw / toplam * 100;

              return `${context.label} : %${oran.toFixed(2)}`;

            }

          }

        }

      }

    };


    this.toplamGenel = this.items[1].toplamGenelGider;

    this.toplamEnerji = this.items[1].toplamEnerjiGideri;

    this.toplamGider = this.toplamGenel + this.toplamEnerji;


    this.giderChartObj?.destroy();

    this.giderChartObj = new Chart(this.giderChart.nativeElement, {

      type: 'doughnut',

      data: {

        labels: [

          'Genel Gider',

          'Enerji Gideri'

        ],

        datasets: [{

          data: [

            this.toplamGenel,

            this.toplamEnerji

          ],

          backgroundColor: [

            '#4A90E2',

            '#4CAF50'

          ],

          borderWidth: 0

        }]

      },

      options

    });

  }

toplamIscilik = 0;
toplamDiger = 0;
toplamIscilikGideri = 0;

private chartOptions: any = {

  responsive: true,

  maintainAspectRatio: false,

  cutout: '72%',

  plugins: {

    legend: {
      display: false
    },

    tooltip: {

      callbacks: {

        label(context: any) {

          const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);

          const oran = total === 0 ? 0 : context.raw / total * 100;

          return `${context.label} : %${oran.toFixed(2)}`;

        }

      }

    }

  }

};

private createIscilikCharts(): void {

  if (!this.iscilikChart) {
    return;
  }

  // Toplam işçilik gideri

  this.toplamIscilik = this.items[0].reduce(

    (toplam: number, item: any) =>

      toplam + ((item.uruneDusenIscilikGideri ?? 0) * (item.satisAdedi ?? 0)),

    0

  );

  // Diğer gider

  this.toplamDiger = this.items[0].reduce(

    (toplam: number, item: any) =>

      toplam + ((item.uruneDusenGider ?? 0) * (item.satisAdedi ?? 0)),

    0

  );

  this.toplamIscilikGideri =
    this.toplamIscilik + this.toplamDiger;

  this.iscilikChartObj?.destroy();

  this.iscilikChartObj = new Chart(this.iscilikChart.nativeElement, {

    type: 'doughnut',

    data: {

      labels: [

        'İşçilik Giderleri',

        'Diğer'

      ],

      datasets: [{

        data: [

          this.toplamIscilik,

          this.toplamDiger

        ],

        backgroundColor: [

          '#4A90E2',

          '#8A94A6'

        ],

        borderWidth: 0

      }]

    },

    options: this.chartOptions

  });

}







}
