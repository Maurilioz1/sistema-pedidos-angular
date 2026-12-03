import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartaoTotal } from './cartao-total';

describe('CartaoTotal', () => {
  let component: CartaoTotal;
  let fixture: ComponentFixture<CartaoTotal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartaoTotal],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CartaoTotal);
    fixture.componentRef.setInput('area', 'Clientes');
    fixture.componentRef.setInput('rota', '/clientes');
    fixture.componentRef.setInput('resumo', 3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
