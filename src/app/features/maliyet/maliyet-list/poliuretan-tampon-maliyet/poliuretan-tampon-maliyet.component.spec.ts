import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliuretanTamponMaliyetComponent } from './poliuretan-tampon-maliyet.component';

describe('PoliuretanTamponMaliyetComponent', () => {
  let component: PoliuretanTamponMaliyetComponent;
  let fixture: ComponentFixture<PoliuretanTamponMaliyetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoliuretanTamponMaliyetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliuretanTamponMaliyetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
