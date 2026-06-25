import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaliyetListComponent } from './maliyet-list/maliyet-list.component';
import { MaliyetGrafikComponent } from './maliyet-grafik/maliyet-grafik.component';
import { FiyatListesiComponent } from './fiyat-listesi/fiyat-listesi.component';
import { GrupBazliDagitimAnahtariComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/grup-bazli-dagitim-anahtari/grup-bazli-dagitim-anahtari.component';
import { GiderHavuzlariVeDagitimAnahtarlariComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/gider-havuzlari-ve-dagitim-anahtarlari.component';



const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: MaliyetListComponent },
      { path: 'grafik', component: MaliyetGrafikComponent },
      { path: 'fiyat-listesi', component: FiyatListesiComponent },
      { path: 'dagitim-anahtari', component: GiderHavuzlariVeDagitimAnahtarlariComponent },
      //    { path: 'create', component: MaliyetCreateComponent },
      //    { path: 'detay/:id', component: MaliyetDetailComponent },
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaliyetRoutingModule { }
