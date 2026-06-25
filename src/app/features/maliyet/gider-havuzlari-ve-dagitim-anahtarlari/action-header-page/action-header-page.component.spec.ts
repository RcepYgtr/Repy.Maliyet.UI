import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionHeaderPageComponent } from './action-header-page.component';

describe('ActionHeaderPageComponent', () => {
  let component: ActionHeaderPageComponent;
  let fixture: ComponentFixture<ActionHeaderPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActionHeaderPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionHeaderPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
