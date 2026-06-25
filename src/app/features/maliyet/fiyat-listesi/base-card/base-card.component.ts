import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-base-card',
  standalone: false,
  templateUrl: './base-card.component.html',
  styleUrl: './base-card.component.scss',
})
export class BaseCardComponent {
  @Input() title?: string;

  @Input() titleSize = 16;

  @Input() titleWeight = 600;

  @Input() padding = 10;

  @Input() titleInfo? :string="";
}
