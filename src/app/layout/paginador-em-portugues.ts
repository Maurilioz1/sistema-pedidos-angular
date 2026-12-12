import { MatPaginatorIntl } from '@angular/material/paginator';

export function criarPaginadorEmPortugues(): MatPaginatorIntl {
  const paginador = new MatPaginatorIntl();

  paginador.itemsPerPageLabel = 'Itens por página';
  paginador.firstPageLabel = 'Primeira página';
  paginador.previousPageLabel = 'Página anterior';
  paginador.nextPageLabel = 'Próxima página';
  paginador.lastPageLabel = 'Última página';

  paginador.getRangeLabel = (indicePagina, tamanhoPagina, total) => {
    if (total === 0 || tamanhoPagina === 0) {
      return `0 de ${total}`;
    }

    const primeiroItem = indicePagina * tamanhoPagina + 1;
    const ultimoItem = Math.min((indicePagina + 1) * tamanhoPagina, total);

    return `${primeiroItem}–${ultimoItem} de ${total}`;
  };

  return paginador;
}
