import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

interface ProdutoDoCatalogo {
    id: number;
    title: string;
    price: number;
    stock: number;
}

interface RespostaCatalogoProdutos {
    products: ProdutoDoCatalogo[];
    total: number;
    skip: number;
    limit: number;
}

@Injectable({ providedIn: 'root' })
export class CatalogoProdutos {
    private readonly http = inject(HttpClient);

    listarProdutos(termo = '') {
        const url = 'https://dummyjson.com/products';
        const params = { limit: 10, select: 'id,title,price,stock' };

        if (termo) {
            return this.http.get<RespostaCatalogoProdutos>(`${url}/search`, {
                params: { ...params, q: termo },
            });
        }

        return this.http.get<RespostaCatalogoProdutos>(url, { params });
    }
}