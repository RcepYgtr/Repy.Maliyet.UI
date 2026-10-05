import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BomListComponent } from './bom-list/bom-list.component';
import { SuspansiyonBomCreateComponent } from './bom-list/suspansiyon-bom/suspansiyon-bom-create/suspansiyon-bom-create.component';
import { SuspansiyonBomDetailComponent } from './bom-list/suspansiyon-bom/suspansiyon-bom-detail/suspansiyon-bom-detail.component';
import { MakineSasesiBomDetailComponent } from './bom-list/makine-sasesi-bom/makine-sasesi-bom-detail/makine-sasesi-bom-detail.component';
import { KabinBomDetailComponent } from './bom-list/kabin-bom/kabin-bom-detail/kabin-bom-detail.component';
import { AgirlikSasesiBomDetailComponent } from './bom-list/agirlik-sasesi-bom/agirlik-sasesi-bom-detail/agirlik-sasesi-bom-detail.component';
import { KapiBomDetailComponent } from './bom-list/kapi-bom/kapi-bom-detail/kapi-bom-detail.component';
import { MotorBomDetailComponent } from './bom-list/motor-bom/motor-bom-detail/motor-bom-detail.component';
import { RegulatorBomDetailComponent } from './bom-list/regulator-bom/regulator-bom-detail/regulator-bom-detail.component';
import { FrenBomDetailComponent } from './bom-list/fren-bom/fren-bom-detail/fren-bom-detail.component';
import { HidrolikTamponBomDetailComponent } from './bom-list/hidrolik-tampon-bom/hidrolik-tampon-bom-detail/hidrolik-tampon-bom-detail.component';
import { PoliuretanTamponBomDetailComponent } from './bom-list/poliuretan-tampon-bom/poliuretan-tampon-bom-detail/poliuretan-tampon-bom-detail.component';
import { TekerlekliPatenBomDetailComponent } from './bom-list/tekerlekli-paten-bom/tekerlekli-paten-bom-detail/tekerlekli-paten-bom-detail.component';
import { ButonBomDetailComponent } from './bom-list/buton-bom/buton-bom-detail/buton-bom-detail.component';
import { KasnakBomDetailComponent } from './bom-list/kasnak-bom/kasnak-bom-detail/kasnak-bom-detail.component';
import { RayMastariBomComponent } from './bom-list/ray-mastari-bom/ray-mastari-bom.component';
import { RayMastariBomDetailComponent } from './bom-list/ray-mastari-bom/ray-mastari-bom-detail/ray-mastari-bom-detail.component';


const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: BomListComponent },

      //  { path: 'cabin-bom-create', component: CabinBomCreateComponent },
      //  { path: 'cabin-bom-detay/:id', component: CabinBomDetailComponent },



      { path: 'kabin-bom-detay/:id', component: KabinBomDetailComponent },

      { path: 'suspansiyon-bom-detay/:id', component: SuspansiyonBomDetailComponent },

      { path: 'makine-sasesi-bom-detay/:id', component: MakineSasesiBomDetailComponent },

      { path: 'agirlik-sasesi-bom-detay/:id', component: AgirlikSasesiBomDetailComponent },

      { path: 'kapi-bom-detay/:id', component: KapiBomDetailComponent },
      { path: 'motor-bom-detay/:id', component: MotorBomDetailComponent },
      { path: 'regulator-bom-detay/:id', component: RegulatorBomDetailComponent },
      { path: 'fren-bom-detay/:id', component: FrenBomDetailComponent },
      { path: 'hidrolik-tampon-bom-detay/:id', component: HidrolikTamponBomDetailComponent },
      { path: 'poliuretan-tampon-bom-detay/:id', component: PoliuretanTamponBomDetailComponent },
      { path: 'tekerlekli-paten-bom-detay/:id', component: TekerlekliPatenBomDetailComponent },
      { path: 'buton-bom-detay/:id', component: ButonBomDetailComponent },
      { path: 'kasnak-bom-detay/:id', component: KasnakBomDetailComponent },
      { path: 'ray-mastari-bom-detay/:id', component: RayMastariBomDetailComponent },
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BomRoutingModule { }
