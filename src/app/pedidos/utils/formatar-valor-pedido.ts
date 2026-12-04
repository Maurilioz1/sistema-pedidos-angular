const formatadorEmReais = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatarValorPedido(centavos: number): string {
  return formatadorEmReais.format(centavos / 100);
}