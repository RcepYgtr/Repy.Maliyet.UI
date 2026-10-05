import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RayMastariBomComponent } from './ray-mastari-bom.component';

describe('RayMastariBomComponent', () => {
  let component: RayMastariBomComponent;
  let fixture: ComponentFixture<RayMastariBomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RayMastariBomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RayMastariBomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
