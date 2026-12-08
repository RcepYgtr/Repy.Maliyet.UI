import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FiyatYonetimSistemiComponent } from './fiyat-yonetim-sistemi.component';
import { FiyatListesiComponent } from './fiyat-listesi/fiyat-listesi.component';
import { FiyatYonetimSistemiRoutingModule } from './fiyat-yonetim-sistemi-router.module';
import { BaseChartDirective } from 'ng2-charts';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../libs/shared/shared.module';
import { AgGridAngular } from 'ag-grid-angular';




@NgModule({
  declarations: [
    FiyatYonetimSistemiComponent,
    FiyatListesiComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AgGridAngular,
    SharedModule,
    FormsModule,
    BaseChartDirective,
    FiyatYonetimSistemiRoutingModule
  ]
})
export class FiyatYonetimSistemiModule { }
