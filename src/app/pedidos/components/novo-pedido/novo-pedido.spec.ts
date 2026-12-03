import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { NovoPedido } from './novo-pedido';
import { RegistroPedidos } from '../../services/registro-pedidos';
import { CatalogoClientes } from '../../../clientes/services/catalogo-clientes';
import { EstadoCatalogoProdutos } from '../../../produtos/services/estado-catalogo-produtos';

describe('NovoPedido', () => {
  let component: NovoPedido;
  let fixture: ComponentFixture<NovoPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovoPedido],
      providers: [
        provideRouter([]),
        {
          provide: CatalogoClientes,
          useValue: { listarClientes: () => of({ users: [], total: 0 }) },
        },
        {
          provide: EstadoCatalogoProdutos,
          useValue: { catalogoInicial$: of({ products: [], total: 0, skip: 0, limit: 10 }) },
        },
        {
          provide: RegistroPedidos,
          useValue: { salvarPedido: () => true },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NovoPedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
