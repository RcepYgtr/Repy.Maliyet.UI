import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiniDetailPanelComponent } from './mini-detail-panel.component';

describe('MiniDetailPanelComponent', () => {
  let component: MiniDetailPanelComponent;
  let fixture: ComponentFixture<MiniDetailPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MiniDetailPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiniDetailPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
