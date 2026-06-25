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
import { MaliyetGrafikComponent } from './maliyet-grafik/maliyet-grafik.component';
import { KabinMaliyetGrafikComponent } from './maliyet-grafik/kabin-maliyet-grafik/kabin-maliyet-grafik.component';
import { MotorMaliyetComponent } from './maliyet-list/motor-maliyet/motor-maliyet.component';
import { FrenMaliyetComponent } from './maliyet-list/fren-maliyet/fren-maliyet.component';
import { RegulatorMaliyetComponent } from './maliyet-list/regulator-maliyet/regulator-maliyet.component';
import { HidrolikTamponMaliyetComponent } from './maliyet-list/hidrolik-tampon-maliyet/hidrolik-tampon-maliyet.component';
import { PoliuretanTamponMaliyetComponent } from './maliyet-list/poliuretan-tampon-maliyet/poliuretan-tampon-maliyet.component';
import { TekerlekliPatenMaliyetComponent } from './maliyet-list/tekerlekli-paten-maliyet/tekerlekli-paten-maliyet.component';
import { ButonMaliyetComponent } from './maliyet-list/buton-maliyet/buton-maliyet.component';
import { FiyatListesiComponent } from './fiyat-listesi/fiyat-listesi.component';
import { KpiCardComponent } from './fiyat-listesi/kpi-card/kpi-card.component';
import { PageHeaderComponent } from './fiyat-listesi/page-header/page-header.component';
import { FilterPanelComponent } from './fiyat-listesi/filter-panel/filter-panel.component';
import { BaseCardComponent } from './fiyat-listesi/base-card/base-card.component';
import { FiyatBilgileriComponent } from './fiyat-listesi/mini-detail-panel/fiyat-bilgileri/fiyat-bilgileri.component';
import { MiniDetailPanelComponent } from './fiyat-listesi/mini-detail-panel/mini-detail-panel.component';
import { UrunDetayComponent } from './fiyat-listesi/mini-detail-panel/urun-detay/urun-detay.component';
import { GiderHavuzlariVeDagitimAnahtarlariComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/gider-havuzlari-ve-dagitim-anahtarlari.component';
import { SabitGiderHavuzuComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/sabit-gider-havuzu/sabit-gider-havuzu.component';
import { DegiskenGiderHavuzuComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/degisken-gider-havuzu/degisken-gider-havuzu.component';
import { HeaderKpiCardComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/header-kpi-card/header-kpi-card.component';
import { ActionHeaderPageComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/action-header-page/action-header-page.component';
import { GrupBazliDagitimAnahtariComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/grup-bazli-dagitim-anahtari/grup-bazli-dagitim-anahtari.component';
import { DetailPanelComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/detail-panel/detail-panel.component';
import { DagitimKurallariComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/detail-panel/dagitim-kurallari/dagitim-kurallari.component';
import { GiderDagitimOzetiComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/detail-panel/gider-dagitim-ozeti/gider-dagitim-ozeti.component';
import { NotlarComponent } from './gider-havuzlari-ve-dagitim-anahtarlari/detail-panel/notlar/notlar.component';

@NgModule({
  declarations: [
    MaliyetComponent,
    MaliyetListComponent,
    AgirlikSasesiMaliyetComponent,
    KabinMaliyetComponent,
    SuspansiyonMaliyetComponent,
    MakineSasesiMaliyetComponent,
    KapiMaliyetComponent,

    MaliyetGrafikComponent,
    KabinMaliyetGrafikComponent,
    
    MotorMaliyetComponent,
    FrenMaliyetComponent,
    RegulatorMaliyetComponent,
    HidrolikTamponMaliyetComponent,
    PoliuretanTamponMaliyetComponent,
    TekerlekliPatenMaliyetComponent,
    ButonMaliyetComponent,
    FiyatListesiComponent,
    KpiCardComponent,
    PageHeaderComponent,
    FilterPanelComponent,
    BaseCardComponent,
    FiyatBilgileriComponent,
    MiniDetailPanelComponent,
    UrunDetayComponent,
    GiderHavuzlariVeDagitimAnahtarlariComponent,
    SabitGiderHavuzuComponent,
    DegiskenGiderHavuzuComponent,
    HeaderKpiCardComponent,
    ActionHeaderPageComponent,
    GrupBazliDagitimAnahtariComponent,
    DetailPanelComponent,
    DagitimKurallariComponent,
    GiderDagitimOzetiComponent,
    NotlarComponent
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
