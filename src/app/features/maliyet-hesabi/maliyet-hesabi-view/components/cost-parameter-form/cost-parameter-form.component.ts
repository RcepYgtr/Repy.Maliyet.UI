import { Component, inject } from '@angular/core';
import { MaliyetHesabiFacade } from '../maliyet-hesabi.facade';
import { AuthService } from '../../../../../../libs/core/auth/auth.service';

@Component({
  selector: 'app-cost-parameter-form',
  standalone: false,
  templateUrl: './cost-parameter-form.component.html',
  styleUrl: './cost-parameter-form.component.scss',
})
export class CostParameterFormComponent {
 readonly vm = inject(MaliyetHesabiFacade);
 
}
