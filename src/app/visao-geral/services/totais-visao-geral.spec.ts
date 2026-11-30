import { TestBed } from '@angular/core/testing';
import { TotaisVisaoGeral } from './totais-visao-geral';

describe('TotaisVisaoGeral', () => {
  let service: TotaisVisaoGeral;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TotaisVisaoGeral);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
