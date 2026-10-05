import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RayMastariMaliyetComponent } from './ray-mastari-maliyet.component';

describe('RayMastariMaliyetComponent', () => {
  let component: RayMastariMaliyetComponent;
  let fixture: ComponentFixture<RayMastariMaliyetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RayMastariMaliyetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RayMastariMaliyetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
