import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [RouterLink, MatButtonModule],
  selector: 'app-pagina-nao-encontrada',
  styleUrl: './pagina-nao-encontrada.css',
  templateUrl: './pagina-nao-encontrada.html',
})
export class PaginaNaoEncontrada { }
