import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-gider-dagitim-ozeti',
  standalone: false,
  templateUrl: './gider-dagitim-ozeti.component.html',
  styleUrl: './gider-dagitim-ozeti.component.scss',
})
export class GiderDagitimOzetiComponent implements OnChanges {

  @Input() totalFixedExpense = 0;

  @Input() totalVariableExpense = 0;

  @Input() totalDistributedExpense = 0;

  fixedRatio = 0;

  variableRatio = 0;

  donutStyle = '';

  ngOnChanges(): void {

    if (!this.totalDistributedExpense) {
      return;
    }

    this.fixedRatio =
      (this.totalFixedExpense / this.totalDistributedExpense) * 100;

    this.variableRatio =
      (this.totalVariableExpense / this.totalDistributedExpense) * 100;

    this.donutStyle =
      `conic-gradient(
          #2563eb 0% ${this.fixedRatio}%,
          #93c5fd ${this.fixedRatio}% 100%
      )`;
  }
}