import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConversorDeMoedaPage } from './conversor-de-moeda.page';

describe('ConversorDeMoedaPage', () => {
  let component: ConversorDeMoedaPage;
  let fixture: ComponentFixture<ConversorDeMoedaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ConversorDeMoedaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
