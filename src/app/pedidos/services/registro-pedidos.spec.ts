import { TestBed } from '@angular/core/testing';
import { RegistroPedidos } from './registro-pedidos';

describe('RegistroPedidos', () => {
  let service: RegistroPedidos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistroPedidos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
