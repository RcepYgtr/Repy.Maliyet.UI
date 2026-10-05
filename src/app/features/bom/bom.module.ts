import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BOMComponent } from '../bom/bom.component';
import { BomListComponent } from './bom-list/bom-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { SharedModule } from '../../../libs/shared/shared.module';
import { BomRoutingModule } from './bom-routing.module';
import { KabinBomComponent } from './bom-list/kabin-bom/kabin-bom.component';
import { SuspansiyonBomComponent } from './bom-list/suspansiyon-bom/suspansiyon-bom.component';
import { SuspansiyonBomCreateComponent } from './bom-list/suspansiyon-bom/suspansiyon-bom-create/suspansiyon-bom-create.component';
import { SuspansiyonBomDetailComponent } from './bom-list/suspansiyon-bom/suspansiyon-bom-detail/suspansiyon-bom-detail.component';
import { MakineSasesiBomComponent } from './bom-list/makine-sasesi-bom/makine-sasesi-bom.component';
import { MakineSasesiBomDetailComponent } from './bom-list/makine-sasesi-bom/makine-sasesi-bom-detail/makine-sasesi-bom-detail.component';
import { KabinBomDetailComponent } from './bom-list/kabin-bom/kabin-bom-detail/kabin-bom-detail.component';
import { AgirlikSasesiBomComponent } from './bom-list/agirlik-sasesi-bom/agirlik-sasesi-bom.component';
import { AgirlikSasesiBomDetailComponent } from './bom-list/agirlik-sasesi-bom/agirlik-sasesi-bom-detail/agirlik-sasesi-bom-detail.component';
import { KapiBomComponent } from './bom-list/kapi-bom/kapi-bom.component';
import { KapiBomDetailComponent } from './bom-list/kapi-bom/kapi-bom-detail/kapi-bom-detail.component';
import { MotorBomComponent } from './bom-list/motor-bom/motor-bom.component';
import { MotorBomDetailComponent } from './bom-list/motor-bom/motor-bom-detail/motor-bom-detail.component';
import { RegulatorBomComponent } from './bom-list/regulator-bom/regulator-bom.component';
import { RegulatorBomDetailComponent } from './bom-list/regulator-bom/regulator-bom-detail/regulator-bom-detail.component';
import { FrenBomComponent } from './bom-list/fren-bom/fren-bom.component';
import { FrenBomDetailComponent } from './bom-list/fren-bom/fren-bom-detail/fren-bom-detail.component';
import { HidrolikTamponBomComponent } from './bom-list/hidrolik-tampon-bom/hidrolik-tampon-bom.component';
import { PoliuretanTamponBomComponent } from './bom-list/poliuretan-tampon-bom/poliuretan-tampon-bom.component';
import { HidrolikTamponBomDetailComponent } from './bom-list/hidrolik-tampon-bom/hidrolik-tampon-bom-detail/hidrolik-tampon-bom-detail.component';
import { PoliuretanTamponBomDetailComponent } from './bom-list/poliuretan-tampon-bom/poliuretan-tampon-bom-detail/poliuretan-tampon-bom-detail.component';
import { TekerlekliPatenBomComponent } from './bom-list/tekerlekli-paten-bom/tekerlekli-paten-bom.component';
import { TekerlekliPatenBomDetailComponent } from './bom-list/tekerlekli-paten-bom/tekerlekli-paten-bom-detail/tekerlekli-paten-bom-detail.component';
import { ButonBomComponent } from './bom-list/buton-bom/buton-bom.component';
import { ButonBomDetailComponent } from './bom-list/buton-bom/buton-bom-detail/buton-bom-detail.component';
import { KasnakBomComponent } from './bom-list/kasnak-bom/kasnak-bom.component';
import { KasnakBomDetailComponent } from './bom-list/kasnak-bom/kasnak-bom-detail/kasnak-bom-detail.component';
import { RayMastariBomComponent } from './bom-list/ray-mastari-bom/ray-mastari-bom.component';
import { RayMastariBomDetailComponent } from './bom-list/ray-mastari-bom/ray-mastari-bom-detail/ray-mastari-bom-detail.component';


@NgModule({
  declarations: [
    BOMComponent,
    BomListComponent,
    
    KabinBomComponent,

    SuspansiyonBomComponent,
    SuspansiyonBomCreateComponent,
    SuspansiyonBomDetailComponent,

    MakineSasesiBomComponent,
    MakineSasesiBomDetailComponent,
    KabinBomDetailComponent,
    AgirlikSasesiBomComponent,
    AgirlikSasesiBomDetailComponent,
    KapiBomComponent,
    KapiBomDetailComponent,
    MotorBomComponent,
    MotorBomDetailComponent,
    RegulatorBomComponent,
    RegulatorBomDetailComponent,
    FrenBomComponent,
    FrenBomDetailComponent,
    HidrolikTamponBomComponent,
    PoliuretanTamponBomComponent,
    HidrolikTamponBomDetailComponent,
    PoliuretanTamponBomDetailComponent,
    TekerlekliPatenBomComponent,
    TekerlekliPatenBomDetailComponent,
    ButonBomComponent,
    ButonBomDetailComponent,
    KasnakBomComponent,
    KasnakBomDetailComponent,
    RayMastariBomComponent,
    RayMastariBomDetailComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AgGridAngular,
    SharedModule,
    FormsModule,
    BomRoutingModule,
    
]
})
export class BOMModule { }
