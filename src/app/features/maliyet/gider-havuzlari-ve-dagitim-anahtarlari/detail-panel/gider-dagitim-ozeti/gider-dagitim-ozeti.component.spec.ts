import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GiderDagitimOzetiComponent } from './gider-dagitim-ozeti.component';

describe('GiderDagitimOzetiComponent', () => {
  let component: GiderDagitimOzetiComponent;
  let fixture: ComponentFixture<GiderDagitimOzetiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GiderDagitimOzetiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GiderDagitimOzetiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
