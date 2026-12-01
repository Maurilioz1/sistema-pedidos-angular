import { TestBed } from '@angular/core/testing';
import { AreasVisaoGeral } from './areas-visao-geral';

describe('AreasVisaoGeral', () => {
  let service: AreasVisaoGeral;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AreasVisaoGeral);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
