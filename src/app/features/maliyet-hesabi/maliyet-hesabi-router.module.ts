import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaliyetHesabiComponent } from './maliyet-hesabi.component';
import { MaliyetHesabiViewComponent } from './maliyet-hesabi-view/maliyet-hesabi-view.component';



const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: MaliyetHesabiComponent },
       { path: 'maliyet', component: MaliyetHesabiViewComponent },

    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaliyetHesabiRoutingModule { }
