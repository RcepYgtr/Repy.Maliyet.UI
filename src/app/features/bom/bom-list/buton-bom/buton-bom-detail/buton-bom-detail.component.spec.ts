import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButonBomDetailComponent } from './buton-bom-detail.component';

describe('ButonBomDetailComponent', () => {
  let component: ButonBomDetailComponent;
  let fixture: ComponentFixture<ButonBomDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ButonBomDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButonBomDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
