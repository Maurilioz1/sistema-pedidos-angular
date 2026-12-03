import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const idProdutoValidoGuard: CanActivateFn = (rota) => {
    const id = rota.paramMap.get('id');

    if (id !== null && /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id))) {
        return true;
    }

    return inject(Router).createUrlTree(['/produtos']);
};