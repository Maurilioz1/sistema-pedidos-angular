import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { VisaoGeral } from './visao-geral';
import { CatalogoClientes } from '../clientes/services/catalogo-clientes';
import { EstadoCatalogoProdutos } from '../produtos/services/estado-catalogo-produtos';

describe('VisaoGeral', () => {
  let component: VisaoGeral;
  let fixture: ComponentFixture<VisaoGeral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisaoGeral],
      providers: [
        {
          provide: EstadoCatalogoProdutos,
          useValue: { totalProdutos$: of(194) },
        },
        {
          provide: CatalogoClientes,
          useValue: { consultarTotalClientes: () => of(208) },
        },
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(VisaoGeral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
