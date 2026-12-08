import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncludedTypeModalComponent } from './included-type-modal.component';

describe('IncludedTypeModalComponent', () => {
  let component: IncludedTypeModalComponent;
  let fixture: ComponentFixture<IncludedTypeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IncludedTypeModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncludedTypeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
