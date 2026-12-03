import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { CatalogoClientes } from '../../services/catalogo-clientes';

@Component({
  imports: [AsyncPipe],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.css',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
  protected readonly clientes$ = inject(CatalogoClientes).listarClientes().pipe(
    map((catalogo) => ({ tipo: 'sucesso', catalogo }) as const),
    catchError(() => of({ tipo: 'erro' } as const)),
  );
}
