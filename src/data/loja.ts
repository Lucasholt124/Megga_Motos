export type Moto = {
  id: string
  nome: string
  ano: number | null
  km: number | null
  preco: number | null
  condicao: 'Nova' | 'Seminova' | null
  categoria?: string
  fotos: string[]
  // Capa transparente opcional. A galeria usa as fotos originais.
  capa?: string
}

export const pendente = 'a confirmar'

export const loja = {
  nome: 'Megga Motos',
  logo: '/instagram/logo.jpg',
  reels: [
    {
      "id": "DhBILOZhaqL",
      "imagem": "/instagram/reel-0.jpg",
      "alt": "Bros vermelha no salão da Megga Motos"
    },
    {
      "id": "Dg-3dTMBp34",
      "imagem": "/instagram/reel-1.jpg",
      "alt": "Duas Sahara na loja"
    },
    {
      "id": "DgxMf_LBEPA",
      "imagem": "/instagram/reel-2.jpg",
      "alt": "Honda CG azul em destaque"
    },
    {
      "id": "DgtHs4ahceV",
      "imagem": "/instagram/reel-3.jpg",
      "alt": "Motos alinhadas na estrada"
    }
  ],
  whatsapp: '5579996546815',
  instagram: 'https://www.instagram.com/megga_motos_/',
  endereco: {
    rua: 'Av. Doutor Carlos Firpo, N-14',
    cidade: 'Ribeirópolis',
    uf: 'SE',
    cep: '49530-000',
  },
  horario: null as string | null,
  parcelas: { financiamento: 48, cartao: 18 },
  // Incluir aqui somente as unidades informadas pela loja.
  // O primeiro item fica em destaque. Valores ausentes devem ser null.
  motos: [] as Moto[],
}

export const pagamentos = {
  vista: 'À vista',
  financiamento: `Financiamento em até ${loja.parcelas.financiamento}x`,
  cartao: `Cartão em até ${loja.parcelas.cartao}x`,
  troca: 'Troca',
}

export type Pagamento = keyof typeof pagamentos

// Apenas modelos citados nas publicações ou nos destaques da Megga Motos. Fontes no README.
type Categoria = 'Urbanas' | 'Aventura'

function referencia(
  id: string,
  modelo: string,
  categoria: Categoria,
  fotos: string[],
  capa = fotos[0],
): Moto {
  return { id, nome: 'Honda ' + modelo, categoria, capa, fotos, ano: null, km: null, preco: null, condicao: null }
}

const referencias = [
  referencia('titan', 'CG Titan', 'Urbanas',
    ['/motos/titan.avif', '/motos/titan-lateral.webp', '/motos/titan-painel.webp'],
    '/motos/titan-capa.webp'),
  referencia('sahara', 'Sahara', 'Aventura',
    ['/motos/sahara.webp', '/motos/sahara-lateral.webp', '/motos/sahara-painel.avif'],
    '/motos/sahara-capa.webp'),
  referencia('pop', 'Pop', 'Urbanas',
    ['/motos/pop.webp', '/motos/pop-lateral.webp', '/motos/pop-farol.avif'],
    '/motos/pop-capa.webp'),
  referencia('bros', 'Bros', 'Aventura',
    ['/motos/bros.webp', '/motos/bros-outra.webp', '/motos/bros-detalhe.webp']),
  referencia('biz', 'Biz', 'Urbanas',
    ['/motos/biz.webp', '/motos/biz-outra.webp', '/motos/biz-detalhe.webp'],
    '/motos/biz-capa.webp'),
  referencia('twister', 'CB Twister 300', 'Urbanas',
    ['/motos/twister.webp', '/motos/twister-outra.webp', '/motos/twister-detalhe.webp']),
]

export const ilustrativa = loja.motos.length === 0
export const vitrine = ilustrativa ? referencias : loja.motos
export const destaques = ilustrativa ? referencias.slice(0, 3) : loja.motos
