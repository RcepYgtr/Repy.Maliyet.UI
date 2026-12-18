import { Component, inject, OnDestroy, OnInit } from '@angular/core';

import { FormBuilder, FormGroup } from '@angular/forms';

import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../../../libs/core/api/_api-client.service';
import { ColDef } from 'ag-grid-community';
import { ProductGroupCostService } from '../../../../libs/core/api/product-group-cost.service';
import { SuspansiyonTypeService } from '../../../../libs/core/api/suspansiyon/suspansiyon-type.service';
import { CalculateProductGroupCostRequest, CostPart, DimensionOption, DynamicColumn, ProductGroup, ProductGroupCostItemDto, ProductGroupCostRowDto, ProductRow, SortField } from '../../../../libs/core/models/maliyet.model';
import { MaliyetHesabiFacade } from './components/maliyet-hesabi.facade';
import { AuthService } from '../../../../libs/core/auth/auth.service';

interface BomTreeRow {

  key: string;

  item: import('../../../../libs/core/models/maliyet.model').ProductGroupCostItemDto;

  level: number;

  expandable: boolean;

  expanded: boolean;

}

@Component({

  selector: 'app-maliyet-hesabi',

  standalone: false,

  templateUrl: './maliyet-hesabi-view.component.html',

  styleUrls: ['./maliyet-hesabi-view.component.scss']

})

export class MaliyetHesabiViewComponent implements OnInit, OnDestroy {



  readonly vm = inject(MaliyetHesabiFacade);
  private readonly authService = inject(AuthService);

  ngOnInit(): void {

    void this.vm.calculate();

  }
  ngOnDestroy(): void { }

  // ========================================
  // COST ANALYSIS PERMISSION
  // ========================================


  // ========================================
  // ROLE CONTROL
  // ========================================

  get isAdmin(): boolean {

    return this.authService.hasRole('Admin');

  }

  get isSalesUser(): boolean {

    return [

      'Satış',
      'Satış/Pazarlama'

    ].some(role => this.authService.hasRole(role));

  }

  // ========================================
  // COST ANALYSIS PERMISSION
  // ========================================

  get showCostAnalysis(): boolean {

    // Admin her zaman öncelikli.
    return this.isAdmin || !this.isSalesUser;

  }
}
