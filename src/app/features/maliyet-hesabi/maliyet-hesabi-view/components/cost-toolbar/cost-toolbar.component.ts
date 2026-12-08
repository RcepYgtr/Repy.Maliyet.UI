import { Component, inject } from '@angular/core';
import { MaliyetHesabiFacade } from '../maliyet-hesabi.facade';

@Component({
  selector: 'app-cost-toolbar',
  standalone: false,
  templateUrl: './cost-toolbar.component.html',
  styleUrl: './cost-toolbar.component.scss',
})
export class CostToolbarComponent {
  readonly vm = inject(MaliyetHesabiFacade);
}
