import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';

interface RespostaTotalClientes {
  total: number;
}

export interface ClienteDoCatalogo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface RespostaCatalogoClientes {
  users: ClienteDoCatalogo[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class CatalogoClientes {
  private readonly http = inject(HttpClient);

  consultarTotalClientes() {
    return this.http
      .get<RespostaTotalClientes>('https://dummyjson.com/users', {
        params: { limit: 1, select: 'id' },
      })
      .pipe(map((resposta) => resposta.total));
  }

  listarClientes(indicePagina = 0, tamanhoPagina = 10) {
    return this.http.get<RespostaCatalogoClientes>('https://dummyjson.com/users', {
      params: {
        limit: tamanhoPagina,
        skip: indicePagina * tamanhoPagina,
        select: 'id,firstName,lastName,email',
      },
    });
  }
}
