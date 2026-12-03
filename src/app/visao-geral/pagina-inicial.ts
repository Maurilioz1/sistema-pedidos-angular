import { Component } from '@angular/core';
import { VisaoGeralModule } from './visao-geral.module';

@Component({
    selector: 'app-pagina-inicial',
    imports: [VisaoGeralModule],
    template: '<app-visao-geral></app-visao-geral>',
})
export class PaginaInicial { }