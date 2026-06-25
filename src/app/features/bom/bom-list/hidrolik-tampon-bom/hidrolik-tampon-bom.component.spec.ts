import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HidrolikTamponBomComponent } from './hidrolik-tampon-bom.component';

describe('HidrolikTamponBomComponent', () => {
  let component: HidrolikTamponBomComponent;
  let fixture: ComponentFixture<HidrolikTamponBomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HidrolikTamponBomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HidrolikTamponBomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
