import { Component, Input } from '@angular/core';
export interface PageAction {
  label: string;
  icon?: string;

  variant:
    | 'default'
    | 'success'
    | 'danger'
    | 'primary';

  command: () => void;
}
@Component({
  selector: 'app-page-header',
  standalone: false,
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {
  @Input() title = '';

  @Input() description = '';

  @Input() actions: PageAction[] = [];

  execute(action: PageAction): void {
    action.command();
  }
}
