import { loja, pagamentos, type Moto, type Pagamento } from './data/loja.ts'

function normalizar(valor: string) {
  return valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

export function opcoes(motos: Moto[], campo: 'categoria' | 'condicao') {
  return [...new Set(motos.map(m => m[campo]).filter((v): v is string => !!v))]
}

export function filtrar(motos: Moto[], busca: string, categoria = '', condicao = '') {
  const termos = normalizar(busca).replaceAll('-', '').split(/\s+/)
  return motos.filter(m => {
    const texto = normalizar([m.nome, m.ano, m.categoria, m.condicao].join(' ')).replace(/[\s-]/g, '')
    return (!categoria || m.categoria === categoria) && (!condicao || m.condicao === condicao)
      && termos.every(t => texto.includes(t))
  })
}

export function preco(moto: Moto) {
  return moto.preco == null ? 'Consulte o valor'
    : moto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function fichaTecnica({ ano, km, condicao }: Moto) {
  const campos: [string, string][] = []
  if (ano != null) campos.push(['Ano', String(ano)])
  if (km != null) campos.push(['Quilometragem', km.toLocaleString('pt-BR') + ' km'])
  if (condicao?.trim()) campos.push(['Condição', condicao])
  return campos
}

export function identificacao(moto: Moto) {
  return [moto.nome, moto.ano, moto.condicao, moto.km == null ? null : moto.km.toLocaleString('pt-BR') + ' km',
    moto.preco == null ? null : preco(moto)].filter(Boolean).join(' · ')
}

export type Pedido = { nome: string; moto: string; pagamento: Pagamento; troca: string }

export function linkWhatsApp({ nome, moto, pagamento, troca }: Pedido) {
  const mensagem = [
    `Olá, ${loja.nome}! Meu nome é ${nome.trim()}.`,
    `Tenho interesse na moto ${moto.trim()}.`,
    `Forma de pagamento: ${pagamentos[pagamento]}.`,
    pagamento === 'troca' && `Minha moto para troca: ${troca.trim()}.`,
    'Podem confirmar a disponibilidade, o preço e as condições de pagamento?',
  ].filter(Boolean).join('\n')
  return `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`
}
