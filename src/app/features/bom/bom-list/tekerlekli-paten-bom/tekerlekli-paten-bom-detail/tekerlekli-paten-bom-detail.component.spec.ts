import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TekerlekliPatenBomDetailComponent } from './tekerlekli-paten-bom-detail.component';

describe('TekerlekliPatenBomDetailComponent', () => {
  let component: TekerlekliPatenBomDetailComponent;
  let fixture: ComponentFixture<TekerlekliPatenBomDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TekerlekliPatenBomDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TekerlekliPatenBomDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
