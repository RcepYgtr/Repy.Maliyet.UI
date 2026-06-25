import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-action-header-page',
  standalone: false,
  templateUrl: './action-header-page.component.html',
  styleUrl: './action-header-page.component.scss',
})
export class ActionHeaderPageComponent {
    @Input() title = '';
  
    @Input() description = '';
  
    @Input() actions: any[] = [];
  
    execute(action: any): void {
      action.command();
    }
}
