import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';

interface RespostaTotalClientes {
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
}