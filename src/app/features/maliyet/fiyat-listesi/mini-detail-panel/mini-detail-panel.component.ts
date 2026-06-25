import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-mini-detail-panel',
  standalone: false,
  templateUrl: './mini-detail-panel.component.html',
  styleUrl: './mini-detail-panel.component.scss',
})
export class MiniDetailPanelComponent {

  @Input() items:any;
}
