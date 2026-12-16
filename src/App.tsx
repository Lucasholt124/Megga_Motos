import { Capa, WhatsApp } from './UI'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, CreditCard,
  HandCoins, Instagram, MapPin, Menu, Repeat2, X, Zap } from 'lucide-react'
import { ilustrativa, loja, pendente, destaques, type Moto } from './data/loja'
import { Catalogo, Detalhe } from './Vitrine'
import Interesse from './Interesse'
import { identificacao } from './catalogo'

const { rua, cidade, uf, cep } = loja.endereco
const local = cidade + ' - ' + uf
const secoes = { inicio: 'Início', motos: 'Motos', interesse: 'Tenho interesse', loja: 'Localização' }

function Marca() {
  return <a href="#inicio" className="marca" aria-label={loja.nome}>
    <img src={loja.logo} alt={loja.nome} />
  </a>
}

function Cabecalho() {
  const [menu, setMenu] = useState(false)
  const [ativa, setAtiva] = useState('inicio')
  const botao = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    function fecharFora(event: PointerEvent) {
      if (!(event.target as Element).closest('header')) setMenu(false)
    }
    document.addEventListener('pointerdown', fecharFora)
    return () => document.removeEventListener('pointerdown', fecharFora)
  }, [menu])
  useEffect(() => {
    const secoesVisiveis = Object.keys(secoes).map(id => document.getElementById(id)!)
    const atualizar = () => {
      const fim = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const atual = secoesVisiveis.filter(el => el.getBoundingClientRect().top <= innerHeight * .35).pop()
      setAtiva(fim ? 'loja' : atual?.id ?? 'inicio')
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [])
  return <header onKeyDown={e => {
    if (menu && e.key === 'Escape') { setMenu(false); botao.current?.focus() }
  }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false) }}>
    <div className="wrap cabecalho" onClick={e => { if ((e.target as Element).closest('a')) setMenu(false) }}>
      <Marca />
      <nav id="menu" className={menu ? 'aberto' : ''} aria-label="Navegação principal">
        {Object.entries(secoes).map(([id, texto]) =>
          <a key={id} href={'#' + id} aria-current={ativa === id ? 'location' : undefined}>{texto}</a>)}
      </nav>
      <a className="btn contato" href={'https://wa.me/' + loja.whatsapp} target="_blank" rel="noreferrer"><WhatsApp /> WhatsApp</a>
      <button ref={botao} className="menu icone" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-controls="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
        {menu ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function Abertura({ abrir }: { abrir: (m: Moto) => void }) {
  const [indice, setIndice] = useState(0)
  const moto = destaques[indice]
  const mudar = (n: number) => setIndice(i => (i + n + destaques.length) % destaques.length)
  return <section className="hero" aria-label="Destaques">
    <div className="wrap abertura">
      <div className="chamada">
        <p className="local"><MapPin size={17} />{local}</p>
        <h1>Sua próxima<br/><em>moto está aqui.</em></h1>
        <p className="sub">Motos novas e seminovas à pronta entrega.<br/>Compra, venda e troca.</p>
        <div className="acoes">
          <a className="btn" href="#motos">Ver motos <ArrowDown size={19} /></a>
          <a className="btn linha" href="#interesse"><WhatsApp /> Tenho interesse</a>
        </div>
      </div>
      <div className="palco">
        <div className="tinta" aria-hidden="true" />
        <div className="chao" aria-hidden="true" />
        <button data-foto={moto.id} className="destaque" key={moto.id} onClick={() => abrir(moto)} aria-label={'Ver detalhes de ' + moto.nome}>
          <Capa moto={moto} principal />
        </button>
        <div className="rotacao">
          <button className="modelo" onClick={() => abrir(moto)}>
            <span aria-live="polite">{moto.nome}</span> <ArrowUpRight size={16} />
            {ilustrativa && <small>Imagem ilustrativa</small>}
          </button>
          {destaques.length > 1 && <>
            <span className="contador">{String(indice + 1).padStart(2, '0')} <span>/ {String(destaques.length).padStart(2, '0')}</span></span>
            <button className="icone" aria-label="Moto anterior" onClick={() => mudar(-1)}><ChevronLeft /></button>
            <button className="icone" aria-label="Próxima moto" onClick={() => mudar(1)}><ChevronRight /></button>
          </>}
        </div>
      </div>
    </div>
  </section>
}

function Servicos() {
  return <div className="faixa"><ul className="wrap servicos">
    <li><Zap /><span>Pronta entrega<small>Novas e seminovas</small></span></li>
    <li><Repeat2 /><span>Aceitamos troca<small>Avalie sua moto</small></span></li>
    <li><HandCoins /><span>Financiamento<small>Em até {loja.parcelas.financiamento}x</small></span></li>
    <li><CreditCard /><span>Cartão de crédito<small>Em até {loja.parcelas.cartao}x</small></span></li>
  </ul></div>
}

function InstagramLoja() {
  return <section className="wrap secao redes" aria-labelledby="videos" data-entrada="">
    <div className="topo">
      <h2 id="videos">Na Megga Motos</h2>
      <a className="perfil" href={loja.instagram} target="_blank" rel="noreferrer">
        <Instagram size={19} /> @{loja.instagram.split('/').filter(Boolean).pop()} <ArrowUpRight size={17} />
      </a>
    </div>
    <div className="reels">
      {loja.reels.map(({id, imagem, alt}) =>
        <a key={id} href={loja.instagram + 'reel/' + id + '/'} target="_blank" rel="noreferrer"
          aria-label={'Assistir no Instagram — ' + alt}>
          <img src={imagem} width="360" height="640" alt={alt} loading="lazy" />
        </a>)}
    </div>
  </section>
}

function Localizacao() {
  const destino = encodeURIComponent([loja.nome, rua, local, cep].join(', '))
  return <section className="wrap secao visitar" id="loja" data-entrada="">
    <h2>Onde estamos</h2>
    <div className="enderecos">
      <div><MapPin /><h3>{local}</h3><p>{rua}<br/>CEP {cep}</p>
        <a href={'https://www.google.com/maps/search/?api=1&query=' + destino} target="_blank" rel="noreferrer">Abrir no Maps <ArrowUpRight /></a>
      </div>
      <div><Clock3 /><h3>Horário de atendimento</h3><p>{loja.horario ?? 'Horário ' + pendente}</p>
        <a href={'https://wa.me/' + loja.whatsapp} target="_blank" rel="noreferrer">Falar com a loja <ArrowUpRight /></a>
      </div>
      <div><Instagram /><h3>Instagram</h3><p>@{loja.instagram.split('/').filter(Boolean).pop()}</p>
        <a href={loja.instagram} target="_blank" rel="noreferrer">Ver perfil <ArrowUpRight /></a>
      </div>
    </div>
  </section>
}

export default function App() {
  const [detalhe, setDetalhe] = useState<Moto | null>(null)
  const [moto, setMoto] = useState('')
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observador = new IntersectionObserver(entradas => entradas.forEach(({target, isIntersecting}) => {
      if (isIntersecting) {
        target.classList.add('entrou')
        observador.unobserve(target)
      }
    }))
    document.querySelectorAll('[data-entrada]').forEach(el => observador.observe(el))
    return () => observador.disconnect()
  }, [])
  function selecionar(item: Moto) {
    setMoto(identificacao(item))
    setDetalhe(null)
    requestAnimationFrame(() => {
      document.getElementById('interesse')?.scrollIntoView()
      document.getElementById('nome')?.focus({preventScroll: true})
    })
  }
  return <div id="inicio">
    {/* A composição CSS deixa o fundo do estúdio aparecer nos brancos das capas de referência. */}
    <svg className="filtros-svg" aria-hidden="true" width="0" height="0">
      <filter id="branco" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feColorMatrix height="77%" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2.4 -2.4 -2.4 7 0" result="foto"/>
        <feColorMatrix in="SourceGraphic" y="77%" height="23%" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.48 -.48 -.48 1.44 0" result="piso"/>
        <feComponentTransfer in="piso" y="77%" height="23%" result="base">
          <feFuncR type="table" tableValues="0 .12 .25 .37 .5 .35 .04 0 0"/>
          <feFuncG type="table" tableValues="0 .12 .25 .37 .5 .35 .04 0 0"/>
          <feFuncB type="table" tableValues="0 .12 .25 .37 .5 .35 .04 0 0"/>
        </feComponentTransfer>
        <feMerge><feMergeNode in="foto"/><feMergeNode in="base"/></feMerge>
      </filter>
    </svg>
    <Cabecalho />
    <main>
      <Abertura abrir={setDetalhe} />
      <Servicos />
      <Catalogo abrir={setDetalhe} />
      <Interesse moto={moto} definirMoto={setMoto} />
      <InstagramLoja />
      <Localizacao />
    </main>
    <footer><div className="wrap"><Marca /><span>© {loja.nome} · {local}</span><a className="icone" href="#inicio" aria-label="Voltar ao início"><ArrowUp /></a></div></footer>
    {detalhe && <Detalhe moto={detalhe} fechar={() => setDetalhe(null)} selecionar={selecionar} />}
  </div>
}
