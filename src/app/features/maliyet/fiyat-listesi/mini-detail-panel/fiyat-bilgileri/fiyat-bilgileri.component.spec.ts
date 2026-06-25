import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiyatBilgileriComponent } from './fiyat-bilgileri.component';

describe('FiyatBilgileriComponent', () => {
  let component: FiyatBilgileriComponent;
  let fixture: ComponentFixture<FiyatBilgileriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FiyatBilgileriComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiyatBilgileriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
