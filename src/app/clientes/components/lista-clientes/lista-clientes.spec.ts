import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ListaClientes } from './lista-clientes';
import { CatalogoClientes } from '../../services/catalogo-clientes';

describe('ListaClientes', () => {
  let component: ListaClientes;
  let fixture: ComponentFixture<ListaClientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaClientes],
      providers: [
        {
          provide: CatalogoClientes,
          useValue: {
            listarClientes: () => of({ users: [], total: 0 }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaClientes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
