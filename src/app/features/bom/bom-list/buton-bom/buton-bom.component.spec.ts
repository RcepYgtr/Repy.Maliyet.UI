import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButonBomComponent } from './buton-bom.component';

describe('ButonBomComponent', () => {
  let component: ButonBomComponent;
  let fixture: ComponentFixture<ButonBomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ButonBomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButonBomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
