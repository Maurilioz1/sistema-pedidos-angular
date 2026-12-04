import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, startWith, switchMap, catchError, of } from 'rxjs';
import { EstoqueProdutos } from '../../services/estoque-produtos';
import { CatalogoProdutos } from '../../services/catalogo-produtos';
import { EstadoCatalogoProdutos } from '../../services/estado-catalogo-produtos';

@Component({
  imports: [AsyncPipe, ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule],
  selector: 'app-lista-produtos',
  styleUrl: './lista-produtos.css',
  templateUrl: './lista-produtos.html',
})
export class ListaProdutos {
  protected readonly estoqueProdutos = inject(EstoqueProdutos);
  private readonly catalogoProdutos = inject(CatalogoProdutos);
  private readonly estadoCatalogoProdutos = inject(EstadoCatalogoProdutos);

  protected readonly formularioBusca = new FormGroup({
    termo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(2)],
    }),
  });

  protected readonly catalogo$ = this.formularioBusca.controls.termo.valueChanges.pipe(
    map((termo) => termo.trim()),
    debounceTime(300),
    startWith(''),
    distinctUntilChanged(),
    switchMap((termo) => {
      if (termo.length === 1) {
        return of({ tipo: 'termo-invalido' } as const);
      }

      const consulta$ = termo
        ? this.catalogoProdutos.listarProdutos(termo)
        : this.estadoCatalogoProdutos.catalogoInicial$;

      return consulta$.pipe(
        map((catalogo) => ({ tipo: 'sucesso', catalogo }) as const),
        startWith({ tipo: 'carregando' } as const),
        catchError(() => of({ tipo: 'erro' } as const)),
      );
    }),
  );
}
