import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { App } from './app';
import { CatalogoProdutos } from './produtos/services/catalogo-produtos';
import { CatalogoClientes } from './clientes/services/catalogo-clientes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: CatalogoProdutos,
          useValue: {
            listarProdutos: () => of({ products: [], total: 0, skip: 0, limit: 10 }),
          },
        },
        {
          provide: CatalogoClientes,
          useValue: { consultarTotalClientes: () => of(208) },
        },
        provideRouter([])
      ],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Sistema de Pedidos');
  });
});
