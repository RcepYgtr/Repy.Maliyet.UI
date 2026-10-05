import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderKpiComponent } from './header-kpi.component';

describe('HeaderKpiComponent', () => {
  let component: HeaderKpiComponent;
  let fixture: ComponentFixture<HeaderKpiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeaderKpiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderKpiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
