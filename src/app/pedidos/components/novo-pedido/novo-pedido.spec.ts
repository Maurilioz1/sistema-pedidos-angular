import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { NovoPedido } from './novo-pedido';
import { RegistroPedidos } from '../../services/registro-pedidos';
import { CatalogoClientes } from '../../../clientes/services/catalogo-clientes';
import { EstoqueProdutos } from '../../../produtos/services/estoque-produtos';
import { EstadoCatalogoProdutos } from '../../../produtos/services/estado-catalogo-produtos';

describe('NovoPedido', () => {
  let component: NovoPedido;
  let fixture: ComponentFixture<NovoPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovoPedido],
      providers: [
        provideRouter([]),
        {
          provide: CatalogoClientes,
          useValue: {
            listarClientes: () =>
              of({
                users: [{ id: 1, firstName: 'Ana', lastName: 'Silva' }],
                total: 1,
              }),
          },
        },
        {
          provide: EstadoCatalogoProdutos,
          useValue: {
            catalogoInicial$: of({
              products: [{ id: 1, title: 'Caderno', price: 15, stock: 5 }],
              total: 1,
              skip: 0,
              limit: 10,
            }),
          },
        },
        {
          provide: EstoqueProdutos,
          useValue: { consultarSaldo: () => 5 },
        },
        {
          provide: RegistroPedidos,
          useValue: { salvarPedido: () => true },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NovoPedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('exibe o cliente, o item e o total após adicionar um produto', () => {
    fixture.detectChanges();

    const tela: HTMLElement = fixture.nativeElement;
    const cliente = tela.querySelector<HTMLSelectElement>('#cliente-pedido')!;
    const produto = tela.querySelector<HTMLSelectElement>('#produto-pedido')!;
    const quantidade = tela.querySelector<HTMLInputElement>('#quantidade-pedido')!;
    const adicionarItem = tela.querySelector<HTMLButtonElement>('fieldset button')!;

    cliente.selectedIndex = 1;
    cliente.dispatchEvent(new Event('change'));

    produto.selectedIndex = 1;
    produto.dispatchEvent(new Event('change'));

    quantidade.value = '2';
    quantidade.dispatchEvent(new Event('input'));

    adicionarItem.click();
    fixture.detectChanges();

    expect(tela.textContent).toContain('Cliente: Ana Silva');
    expect(tela.querySelector('ul li')?.textContent).toContain('Caderno — Quantidade: 2');
    expect(tela.textContent).toMatch(/Total do pedido:\s*R\$\s*30,00/);
  });

  it('exibe um alerta e não adiciona o item quando a quantidade supera o estoque', () => {
    fixture.detectChanges();

    const tela: HTMLElement = fixture.nativeElement;
    const cliente = tela.querySelector<HTMLSelectElement>('#cliente-pedido')!;
    const produto = tela.querySelector<HTMLSelectElement>('#produto-pedido')!;
    const quantidade = tela.querySelector<HTMLInputElement>('#quantidade-pedido')!;
    const adicionarItem = tela.querySelector<HTMLButtonElement>('fieldset button')!;

    cliente.selectedIndex = 1;
    cliente.dispatchEvent(new Event('change'));

    produto.selectedIndex = 1;
    produto.dispatchEvent(new Event('change'));

    quantidade.value = '6';
    quantidade.dispatchEvent(new Event('input'));

    adicionarItem.click();
    fixture.detectChanges();

    expect(tela.querySelector('[role="alert"]')?.textContent).toMatch(/estoque/i);
    expect(tela.querySelectorAll('ul li')).toHaveLength(0);
    expect(tela.textContent).toMatch(/Total do pedido:\s*R\$\s*0,00/);
  });
});
