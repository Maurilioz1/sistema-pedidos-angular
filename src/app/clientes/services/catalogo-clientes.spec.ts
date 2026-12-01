import { TestBed } from '@angular/core/testing';
import { CatalogoClientes } from './catalogo-clientes';

describe('CatalogoClientes', () => {
  let service: CatalogoClientes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CatalogoClientes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
