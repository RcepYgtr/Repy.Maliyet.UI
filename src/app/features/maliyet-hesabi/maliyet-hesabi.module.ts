import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaliyetHesabiRoutingModule } from './maliyet-hesabi-router.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { SharedModule } from '../../../libs/shared/shared.module';
import { MaliyetHesabiComponent } from './maliyet-hesabi.component';
import { MaliyetHesabiViewComponent } from './maliyet-hesabi-view/maliyet-hesabi-view.component';
import { CostToolbarComponent } from './maliyet-hesabi-view/components/cost-toolbar/cost-toolbar.component';
import { CostParameterFormComponent } from './maliyet-hesabi-view/components/cost-parameter-form/cost-parameter-form.component';
import { CostResultTableComponent } from './maliyet-hesabi-view/components/cost-result-table/cost-result-table.component';
import { CostAnalysisComponent } from './maliyet-hesabi-view/components/cost-analysis/cost-analysis.component';
import { CostBomModalComponent } from './maliyet-hesabi-view/components/cost-bom-modal/cost-bom-modal.component';
import { MALIYET_HESABI_PROVIDERS, MaliyetHesabiFacade } from './maliyet-hesabi-view/components/maliyet-hesabi.facade';
import { IncludedTypeModalComponent } from './maliyet-hesabi-view/components/included-type-modal/included-type-modal.component';


@NgModule({
  declarations: [
    MaliyetHesabiComponent,
    MaliyetHesabiViewComponent,
    CostToolbarComponent,
    CostParameterFormComponent,
    CostResultTableComponent,
    CostAnalysisComponent,
    CostBomModalComponent,
    IncludedTypeModalComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AgGridAngular,
    SharedModule,
    FormsModule,
    MaliyetHesabiRoutingModule,
    
  ],
   providers: [
    MaliyetHesabiFacade,
    MALIYET_HESABI_PROVIDERS
  ]
})
export class MaliyetHesabiModule { }
