import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface ProdutoDoCatalogo {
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

  listarProdutos(termo = '', indicePagina = 0, tamanhoPagina = 10) {
    const url = 'https://dummyjson.com/products';
    const params = {
      limit: tamanhoPagina,
      skip: indicePagina * tamanhoPagina,
      select: 'id,title,price,stock',
    };

    if (termo) {
      return this.http.get<RespostaCatalogoProdutos>(`${url}/search`, {
        params: { ...params, q: termo },
      });
    }

    return this.http.get<RespostaCatalogoProdutos>(url, { params });
  }

  consultarProduto(id: number) {
    return this.http.get<ProdutoDoCatalogo>(`https://dummyjson.com/products/${id}`);
  }
}
