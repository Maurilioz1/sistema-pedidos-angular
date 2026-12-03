import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'produtos', renderMode: RenderMode.Prerender },
  { path: 'produtos/:id', renderMode: RenderMode.Server },
  { path: 'clientes', renderMode: RenderMode.Prerender },
  { path: 'pedidos', renderMode: RenderMode.Prerender },
  { path: 'pedidos/novo', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];