import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaliyetComponent } from './maliyet.component';
import { MaliyetListComponent } from './maliyet-list/maliyet-list.component';
import { AppRoutingModule } from "../../app-routing.module";
import { MaliyetRoutingModule } from './maliyet-router.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../../libs/shared/shared.module';
import { AgGridAngular } from 'ag-grid-angular';
import { KabinMaliyetComponent } from './maliyet-list/kabin-maliyet/kabin-maliyet.component';
import { SuspansiyonMaliyetComponent } from './maliyet-list/suspansiyon-maliyet/suspansiyon-maliyet.component';
import { MakineSasesiMaliyetComponent } from './maliyet-list/makine-sasesi-maliyet/makine-sasesi-maliyet.component';
import { AgirlikSasesiMaliyetComponent } from './maliyet-list/agirlik-sasesi-maliyet/agirlik-sasesi-maliyet.component';
import { KapiMaliyetComponent } from './maliyet-list/kapi-maliyet/kapi-maliyet.component';

import { BaseChartDirective } from 'ng2-charts';
import { MotorMaliyetComponent } from './maliyet-list/motor-maliyet/motor-maliyet.component';
import { FrenMaliyetComponent } from './maliyet-list/fren-maliyet/fren-maliyet.component';
import { RegulatorMaliyetComponent } from './maliyet-list/regulator-maliyet/regulator-maliyet.component';
import { HidrolikTamponMaliyetComponent } from './maliyet-list/hidrolik-tampon-maliyet/hidrolik-tampon-maliyet.component';
import { PoliuretanTamponMaliyetComponent } from './maliyet-list/poliuretan-tampon-maliyet/poliuretan-tampon-maliyet.component';
import { TekerlekliPatenMaliyetComponent } from './maliyet-list/tekerlekli-paten-maliyet/tekerlekli-paten-maliyet.component';
import { ButonMaliyetComponent } from './maliyet-list/buton-maliyet/buton-maliyet.component';
import { MaliyetDagilimiComponent } from './maliyet-dagilimi/maliyet-dagilimi.component';
import { EnerjiGiderTableComponent } from './maliyet-dagilimi/enerji-gider-table/enerji-gider-table.component';
import { HeaderKpiComponent } from './maliyet-dagilimi/header-kpi/header-kpi.component';
import { ResultTableComponent } from './maliyet-dagilimi/result-table/result-table.component';
import { GorselAnalizComponent } from './maliyet-dagilimi/gorsel-analiz/gorsel-analiz.component';
import { GenelGiderTableComponent } from './maliyet-dagilimi/genel-gider-table/genel-gider-table.component';
import { RayMastariMaliyetComponent } from './maliyet-list/ray-mastari-maliyet/ray-mastari-maliyet.component';
import { KasnakMaliyetComponent } from './maliyet-list/kasnak-maliyet/kasnak-maliyet.component';
import { AylikMaliyetVeSatisPlanlamaComponent } from './aylik-maliyet-ve-satis-planlama/aylik-maliyet-ve-satis-planlama.component';
import { AylikPlanVeKarlilikTablosuComponent } from './aylik-maliyet-ve-satis-planlama/aylik-plan-ve-karlilik-tablosu/aylik-plan-ve-karlilik-tablosu.component';
import { AylikGiderTablosuComponent } from './aylik-maliyet-ve-satis-planlama/aylik-gider-tablosu/aylik-gider-tablosu.component';

@NgModule({
  declarations: [
    MaliyetComponent,
    MaliyetListComponent,
    AgirlikSasesiMaliyetComponent,
    KabinMaliyetComponent,
    SuspansiyonMaliyetComponent,
    MakineSasesiMaliyetComponent,
    KapiMaliyetComponent,
    MotorMaliyetComponent,
    FrenMaliyetComponent,
    RegulatorMaliyetComponent,
    HidrolikTamponMaliyetComponent,
    PoliuretanTamponMaliyetComponent,
    TekerlekliPatenMaliyetComponent,
    ButonMaliyetComponent,
    MaliyetDagilimiComponent,
    EnerjiGiderTableComponent,
    HeaderKpiComponent,
    ResultTableComponent,
    GorselAnalizComponent,
    GenelGiderTableComponent,
    RayMastariMaliyetComponent,
    KasnakMaliyetComponent,
    AylikMaliyetVeSatisPlanlamaComponent,
    AylikPlanVeKarlilikTablosuComponent,
    AylikGiderTablosuComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AgGridAngular,
    SharedModule,
    FormsModule,
    MaliyetRoutingModule,
    BaseChartDirective,

],
})
export class MaliyetModule { }
