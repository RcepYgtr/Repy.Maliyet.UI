import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-grup-bazli-dagitim-anahtari',
  standalone: false,
  templateUrl: './grup-bazli-dagitim-anahtari.component.html',
  styleUrl: './grup-bazli-dagitim-anahtari.component.scss',
})
export class GrupBazliDagitimAnahtariComponent {
  @Input() items: any[] = [];


  getTotalFixedExpense(): number {
    if (!this.items?.length)
      return 0;
    return this.items.reduce(
      (sum, item) => sum + item.toplamSabitGider,
      0
    );
  }

  getTotalVariableExpense(): number {
    if (!this.items?.length)
      return 0;
    return this.items.reduce(
      (sum, item) => sum + item.toplamDegiskenGider,
      0
    );
  }

  getTotalDistributedExpense(): number {
    if (!this.items?.length)
      return 0;
    return this.items.reduce(
      (sum, item) => sum + item.toplamGider,
      0
    );
  }

  getTotalRevenue(): number {
    if (!this.items?.length)
      return 0;
    return this.items.reduce(
      (sum, item) => sum + item.aylikCiro,
      0
    );
  }

  toggle(item: any) {
    item.expanded = !item.expanded;
  }


  formatMoney(value: number): string {
    return value.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' ₺';
  }
}
