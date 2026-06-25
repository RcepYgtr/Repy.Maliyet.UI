import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliuretanTamponBomDetailComponent } from './poliuretan-tampon-bom-detail.component';

describe('PoliuretanTamponBomDetailComponent', () => {
  let component: PoliuretanTamponBomDetailComponent;
  let fixture: ComponentFixture<PoliuretanTamponBomDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoliuretanTamponBomDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliuretanTamponBomDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
