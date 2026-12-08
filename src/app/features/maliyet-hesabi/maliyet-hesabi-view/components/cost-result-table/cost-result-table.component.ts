import { Component, inject } from '@angular/core';
import { IncludedType, ProductTreeNode } from '../../../../../../libs/core/models/maliyet.model';
import { MaliyetHesabiFacade } from '../maliyet-hesabi.facade';

@Component({
  selector: 'app-cost-result-table',
  standalone: false,
  templateUrl: './cost-result-table.component.html',
  styleUrl: './cost-result-table.component.scss',
})
export class CostResultTableComponent {
readonly vm = inject(MaliyetHesabiFacade);

  openProductTree(
    node: ProductTreeNode,
    event: Event
  ): void {

    event.stopPropagation();

    if (node.child) {

      this.vm.openDoorComponent(
        node.row,
        node.child
      );

    } else {

      this.vm.openBom(node.row);

    }

  }

  changeIncludedCost(
    type: IncludedType,
    event: Event
  ): void {

    const input = event.target as HTMLInputElement;

    const checked = input.checked;

    // Model seçimi onaylanmadan checkbox işaretlenmesin.

    if (checked) {

      input.checked = type === 'suspansiyon'
        ? this.vm.includeSuspansiyon
        : this.vm.includeFren;

    }

    this.vm.onIncludedCostsChange(type, checked);

  }
}
