import { Component, Input } from '@angular/core';
export interface KpiCardDto {
  title: string;
  value: string | number;
  description: string;

  icon: string;

  iconColor: string;
  iconBackground: string;
}
@Component({
  selector: 'app-kpi-card',
  standalone: false,
  templateUrl: './kpi-card.component.html',
  styleUrl: './kpi-card.component.scss',
})
export class KpiCardComponent {
  @Input() card!: KpiCardDto;
}
