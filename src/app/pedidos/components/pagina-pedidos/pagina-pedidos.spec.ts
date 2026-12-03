import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginaPedidos } from './pagina-pedidos';
import { RegistroPedidos } from '../../services/registro-pedidos';

describe('PaginaPedidos', () => {
  let component: PaginaPedidos;
  let fixture: ComponentFixture<PaginaPedidos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaPedidos],
      providers: [
        provideRouter([]),
        {
          provide: RegistroPedidos,
          useValue: { pedidos: signal([]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginaPedidos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
