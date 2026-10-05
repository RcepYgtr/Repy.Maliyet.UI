import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header-kpi',
  standalone: false,
  templateUrl: './header-kpi.component.html',
  styleUrl: './header-kpi.component.scss',
})
export class HeaderKpiComponent {
 @Input() card!: any;
}
