import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnerjiGiderTableComponent } from './enerji-gider-table.component';

describe('EnerjiGiderTableComponent', () => {
  let component: EnerjiGiderTableComponent;
  let fixture: ComponentFixture<EnerjiGiderTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnerjiGiderTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnerjiGiderTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
