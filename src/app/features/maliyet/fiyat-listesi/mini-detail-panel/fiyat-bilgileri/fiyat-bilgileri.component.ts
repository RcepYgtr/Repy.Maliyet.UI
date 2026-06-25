import { Component } from '@angular/core';

@Component({
  selector: 'app-fiyat-bilgileri',
  standalone: false,
  templateUrl: './fiyat-bilgileri.component.html',
  styleUrl: './fiyat-bilgileri.component.scss',
})
export class FiyatBilgileriComponent {
  items: any[] = [
    {
      label: 'Toplam Direkt Maliyet',
      value: '₺8.742.680,00'
    },
    {
      label: 'Toplam Gider',
      value: '₺2.316.450,00'
    },
    {
      label: 'Toplam Maliyet',
      value: '₺11.059.130,00'
    },
    {
      label: 'Toplam Net Kar',
      value: '₺3.041.872,00',
      highlight: true
    }
  ];

}
