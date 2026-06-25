import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliuretanTamponBomComponent } from './poliuretan-tampon-bom.component';

describe('PoliuretanTamponBomComponent', () => {
  let component: PoliuretanTamponBomComponent;
  let fixture: ComponentFixture<PoliuretanTamponBomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoliuretanTamponBomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliuretanTamponBomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
