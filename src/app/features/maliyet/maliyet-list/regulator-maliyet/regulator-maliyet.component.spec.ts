import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegulatorMaliyetComponent } from './regulator-maliyet.component';

describe('RegulatorMaliyetComponent', () => {
  let component: RegulatorMaliyetComponent;
  let fixture: ComponentFixture<RegulatorMaliyetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegulatorMaliyetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegulatorMaliyetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
