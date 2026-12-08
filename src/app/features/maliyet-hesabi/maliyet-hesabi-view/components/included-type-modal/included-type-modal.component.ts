import { Component, HostListener, inject } from '@angular/core';
import { MaliyetHesabiFacade } from '../maliyet-hesabi.facade';

@Component({
  selector: 'app-included-type-modal',
  standalone: false,
  templateUrl: './included-type-modal.component.html',
  styleUrl: './included-type-modal.component.scss',
})
export class IncludedTypeModalComponent {
 readonly vm = inject(MaliyetHesabiFacade);

  selectModel(id: number): void {

    this.vm.pendingIncludedTypeId = id;

  }

  onSearch(event: Event): void {

    this.vm.includedTypeSearch =
      (event.target as HTMLInputElement).value;

  }

  @HostListener('document:keydown.escape')
  onEscape(): void {

    if (this.vm.includedTypeModalVisible) {

      this.vm.closeIncludedTypeModal();

    }

  }

}
