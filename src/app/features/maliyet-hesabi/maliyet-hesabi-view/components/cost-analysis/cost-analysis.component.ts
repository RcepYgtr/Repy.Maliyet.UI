import { Component, inject } from '@angular/core';
import { MaliyetHesabiFacade } from '../maliyet-hesabi.facade';
import { CostPart, ProductRow } from '../../../../../../libs/core/models/maliyet.model';

@Component({
  selector: 'app-cost-analysis',
  standalone: false,
  templateUrl: './cost-analysis.component.html',
  styleUrl: './cost-analysis.component.scss',
})
export class CostAnalysisComponent {
 
  private readonly vm = inject(MaliyetHesabiFacade);

  get selectedRow(): ProductRow | null {

    return this.vm.selectedRow;

  }

  get saleProfit(): number | null {

    return this.vm.saleProfit;

  }

  get donutStyle(): string {

    return this.vm.donutStyle;

  }

  get highestPart(): CostPart | null {

    return this.vm.highestPart;

  }

  money(value: number | null | undefined): string {

    return this.vm.money(value);

  }

  pct(
    value: number | null | undefined,
    total: number | null | undefined
  ): string {

    return this.vm.pct(value, total);

  }

  fraction(
    value: number | null | undefined,
    total: number | null | undefined
  ): number {

    return this.vm.fraction(value, total);

  }

  openBom(row: ProductRow): void {

    this.vm.openBom(row);

  }

}
