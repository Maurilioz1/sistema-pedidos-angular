import { TestBed } from '@angular/core/testing';
import { CatalogoProdutos } from './catalogo-produtos';

describe('CatalogoProdutos', () => {
  let service: CatalogoProdutos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CatalogoProdutos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
