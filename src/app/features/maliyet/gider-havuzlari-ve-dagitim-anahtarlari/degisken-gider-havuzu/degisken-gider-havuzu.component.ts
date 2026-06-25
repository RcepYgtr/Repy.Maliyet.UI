import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-degisken-gider-havuzu',
  standalone: false,
  templateUrl: './degisken-gider-havuzu.component.html',
  styleUrl: './degisken-gider-havuzu.component.scss',
})
export class DegiskenGiderHavuzuComponent {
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
