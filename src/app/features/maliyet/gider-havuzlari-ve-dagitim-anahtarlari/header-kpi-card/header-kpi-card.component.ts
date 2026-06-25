import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header-kpi-card',
  standalone: false,
  templateUrl: './header-kpi-card.component.html',
  styleUrl: './header-kpi-card.component.scss',
})
export class HeaderKpiCardComponent {
 @Input() card!: any;
}
