import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaliyetListComponent } from './maliyet-list/maliyet-list.component';
import { MaliyetDagilimiComponent } from './maliyet-dagilimi/maliyet-dagilimi.component';
import { AylikMaliyetVeSatisPlanlamaComponent } from './aylik-maliyet-ve-satis-planlama/aylik-maliyet-ve-satis-planlama.component';



const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: MaliyetListComponent },
      // { path: 'fiyat-listesi', component: FiyatListesiComponent },
      // { path: 'dagitim-anahtari', component: GiderHavuzlariVeDagitimAnahtarlariComponent },
      { path: 'fiyat-listesi', component: MaliyetDagilimiComponent },
      { path: 'aylık-maliyet-ve-satis-planlama', component: AylikMaliyetVeSatisPlanlamaComponent },
      // { path: 'create', component: MaliyetCreateComponent },
      // { path: 'detay/:id', component: MaliyetDetailComponent },
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaliyetRoutingModule { }
