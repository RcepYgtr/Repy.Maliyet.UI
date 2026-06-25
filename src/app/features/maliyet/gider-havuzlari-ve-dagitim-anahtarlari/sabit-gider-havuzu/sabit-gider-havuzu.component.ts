import { Component, Input, } from '@angular/core';

@Component({
  selector: 'app-sabit-gider-havuzu',
  standalone: false,
  templateUrl: './sabit-gider-havuzu.component.html',
  styleUrl: './sabit-gider-havuzu.component.scss',
})
export class SabitGiderHavuzuComponent {

  @Input()
  items: any[] = [];

  getTotalAmount(): number {

    if (!this.items?.length)
      return 0;

    return this.items.reduce(
      (sum, item) => sum + item.amount,
      0
    );
  }


formatMoney(value: number): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' ₺';
}
}
