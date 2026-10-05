import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RayMastariBomDetailComponent } from './ray-mastari-bom-detail.component';

describe('RayMastariBomDetailComponent', () => {
  let component: RayMastariBomDetailComponent;
  let fixture: ComponentFixture<RayMastariBomDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RayMastariBomDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RayMastariBomDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
