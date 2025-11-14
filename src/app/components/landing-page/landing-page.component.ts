import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Produto {
  nome: string;
  descricao: string;
  preco: string;
  image: string;
  categoria: 'galeto' | 'acompanhamento' | 'bebida' | 'sobremesa';
  destaque?: boolean;
}

interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements OnInit, OnDestroy {
  // WhatsApp
  whatsappNumber = '5579991744100';

  // Menu Mobile
  menuOpen = false;

  // Carrinho
  carrinho: ItemCarrinho[] = [];
  carrinhoAberto = false;

  // Form
  contatoForm: FormGroup;
  enviando = false;

  // Toast
  mostrarToast = false;
  toastTipo: 'success' | 'error' | 'warning' = 'success';
  toastTitulo = '';
  toastMensagem = '';
  toastTimeout: any;

  // Self-Service
  precoSelfService = 35.00; // por kg

  // Filtro de Cardápio
  categoriaAtiva: 'galeto' | 'acompanhamento' | 'bebida' = 'galeto';

  // Produtos Simplificados
  produtos: Produto[] = [
    // Galetos
    {
      nome: 'Meio Galeto com Batata',
      descricao: 'Meio galeto assado + batata frita + farofa.',
      preco: 'R$ 35,00',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&h=400&fit=crop',
      categoria: 'galeto',
      destaque: true
    },
    {
      nome: 'Galeto Inteiro com Batata',
      descricao: 'Galeto inteiro + batata frita + farofa. Serve 2 pessoas.',
      preco: 'R$ 60,00',
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&h=400&fit=crop',
      categoria: 'galeto',
      destaque: true
    },
    // Acompanhamentos
    {
      nome: 'Arroz',
      descricao: 'Arroz branco soltinho (porção individual).',
      preco: 'R$ 8,00',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop',
      categoria: 'acompanhamento'
    },
    {
      nome: 'Feijão',
      descricao: 'Feijão caseiro bem temperado (porção individual).',
      preco: 'R$ 8,00',
      image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600&h=400&fit=crop',
      categoria: 'acompanhamento'
    },
    // Bebidas
    {
      nome: 'Refrigerante Lata',
      descricao: 'Coca-Cola, Guaraná ou Fanta (350ml).',
      preco: 'R$ 5,00',
      image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=600&h=400&fit=crop',
      categoria: 'bebida'
    },
    {
      nome: 'Refrigerante 2L',
      descricao: 'Coca-Cola, Guaraná ou Fanta.',
      preco: 'R$ 12,00',
      image: 'https://images.unsplash.com/photo-1629203849960-965c274af9e6?w=600&h=400&fit=crop',
      categoria: 'bebida'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.contatoForm = this.fb.group({
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      endereco: ['', Validators.required],
      observacoes: ['']
    });
  }

  ngOnInit(): void {
    this.setupScrollAnimations();
  }

  ngOnDestroy(): void {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
  }

  // Scroll Animations
  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollElements = document.querySelectorAll('.scroll-animate');
    scrollElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }

  setupScrollAnimations(): void {
    setTimeout(() => this.onWindowScroll(), 100);
  }

  // Menu
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  // Toast
  mostrarNotificacao(titulo: string, mensagem: string, tipo: 'success' | 'error' | 'warning' = 'success'): void {
    this.toastTitulo = titulo;
    this.toastMensagem = mensagem;
    this.toastTipo = tipo;
    this.mostrarToast = true;

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.fecharToast();
    }, 4000);
  }

  fecharToast(): void {
    this.mostrarToast = false;
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
  }

  // Carrinho
  adicionarAoCarrinho(produto: Produto): void {
    const itemExistente = this.carrinho.find(item => item.produto.nome === produto.nome);
    
    if (itemExistente) {
      itemExistente.quantidade++;
      console.log('Item já existe, incrementando:', itemExistente);
    } else {
      this.carrinho.push({ produto, quantidade: 1 });
      console.log('Novo item adicionado:', produto.nome);
    }

    console.log('Carrinho atual:', this.carrinho);

    this.mostrarNotificacao(
      'Adicionado! 🛒',
      `${produto.nome} adicionado ao carrinho.`,
      'success'
    );
  }

  removerDoCarrinho(index: number): void {
    this.carrinho.splice(index, 1);
  }

  aumentarQuantidade(index: number): void {
    if (this.carrinho[index]) {
      this.carrinho[index].quantidade++;
      console.log('Aumentando quantidade:', this.carrinho[index]);
    }
  }

  diminuirQuantidade(index: number): void {
    if (this.carrinho[index]) {
      if (this.carrinho[index].quantidade > 1) {
        this.carrinho[index].quantidade--;
        console.log('Diminuindo quantidade:', this.carrinho[index]);
      } else {
        this.removerDoCarrinho(index);
      }
    }
  }

  getTotalItens(): number {
    return this.carrinho.reduce((total, item) => total + item.quantidade, 0);
  }

  getValorTotal(): number {
    return this.carrinho.reduce((total, item) => {
      const precoString = item.produto.preco.replace(/[^\d,]/g, '').replace(',', '.');
      const preco = parseFloat(precoString) || 0;
      return total + (preco * item.quantidade);
    }, 0);
  }

  toggleCarrinho(): void {
    this.carrinhoAberto = !this.carrinhoAberto;
  }

  limparCarrinho(): void {
    this.carrinho = [];
  }

  // Pedido Self-Service
  pedirSelfService(): void {
    const mensagem = `🍽️ *Pedido Self-Service*%0A%0AOlá! Gostaria de informações sobre o self-service.%0A%0A_Enviado pelo site_`;
    this.abrirWhatsApp(mensagem);
  }

  // Finalizar Pedido
  enviarPedido(): void {
    if (this.contatoForm.invalid) {
      Object.keys(this.contatoForm.controls).forEach(key => {
        this.contatoForm.get(key)?.markAsTouched();
      });
      this.mostrarNotificacao(
        'Campos Obrigatórios',
        'Preencha todos os campos.',
        'error'
      );
      return;
    }

    if (this.carrinho.length === 0) {
      this.mostrarNotificacao(
        'Carrinho Vazio',
        'Adicione produtos ao carrinho.',
        'warning'
      );
      return;
    }

    this.enviando = true;

    const { nome, telefone, endereco, observacoes } = this.contatoForm.value;
    
    let produtosTexto = '';
    this.carrinho.forEach(item => {
      produtosTexto += `• ${item.quantidade}x ${item.produto.nome} - ${item.produto.preco}%0A`;
    });

    const valorTotal = this.getValorTotal().toFixed(2).replace('.', ',');

    const mensagemWhatsApp = `🍗 *PEDIDO - Galeto Expresso*%0A%0A` +
      `*📦 Itens:*%0A${produtosTexto}%0A` +
      `*💰 Total:* R$ ${valorTotal}%0A%0A` +
      `*👤 Cliente:*%0A` +
      `*Nome:* ${nome}%0A` +
      `*Tel:* ${telefone}%0A` +
      `*Endereço:* ${endereco}%0A` +
      (observacoes ? `*Obs:* ${observacoes}%0A` : '') +
      `%0A_Pedido via site_`;

    this.abrirWhatsApp(mensagemWhatsApp);

    setTimeout(() => {
      this.enviando = false;
      this.contatoForm.reset();
      this.carrinho = [];
      this.carrinhoAberto = false;
      this.mostrarNotificacao(
        'Pedido Enviado! 🎉',
        'Aguarde nosso contato via WhatsApp!',
        'success'
      );
    }, 1000);
  }

  abrirWhatsApp(mensagem: string): void {
    window.open(`https://wa.me/${this.whatsappNumber}?text=${mensagem}`, '_blank');
  }

  contatoRapido(): void {
    const mensagem = 'Olá! Gostaria de fazer um pedido no Galeto Expresso.';
    this.abrirWhatsApp(encodeURIComponent(mensagem));
  }

  scrollToCarrinho(): void {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // TrackBy para otimizar a renderização do carrinho
  trackByIndex(index: number): number {
    return index;
  }

  // Pedido de Produto Específico
  fazerPedidoProduto(produto: Produto): void {
    const mensagem = `🍗 *Pedido - Galeto Expresso*%0A%0A` +
      `Olá! Gostaria de pedir:%0A%0A` +
      `*${produto.nome}*%0A` +
      `${produto.descricao}%0A` +
      `Valor: ${produto.preco}%0A%0A` +
      `_Pedido via site_`;
    
    this.abrirWhatsApp(mensagem);
  }

  // Filtros
  getProdutosPorCategoria(categoria: string): Produto[] {
    return this.produtos.filter(p => p.categoria === categoria);
  }

  getProdutosDestaque(): Produto[] {
    return this.produtos.filter(p => p.destaque);
  }

  filtrarCategoria(categoria: 'galeto' | 'acompanhamento' | 'bebida'): void {
    this.categoriaAtiva = categoria;
  }

  getProdutosFiltrados(): Produto[] {
    return this.produtos.filter(p => p.categoria === this.categoriaAtiva);
  }
}
