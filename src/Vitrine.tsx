import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { filtrar, opcoes, preco } from './catalogo'
import { ilustrativa, pendente, vitrine, type Moto } from './data/loja'
import { Capa } from './UI'

function inclinar(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const { left, top, width, height } = el.getBoundingClientRect()
  el.style.setProperty('--ry', ((e.clientX - left) / width - .5) * 7 + 'deg')
  el.style.setProperty('--rx', (.5 - (e.clientY - top) / height) * 7 + 'deg')
}

const rotulos: Record<string, string> = {
  Urbanas: 'Urbana',
}
const porPagina = 6
const categorias = opcoes(vitrine, 'categoria')
const condicoes = opcoes(vitrine, 'condicao')

export function Catalogo({ abrir }: { abrir: (m: Moto) => void }) {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [condicao, setCondicao] = useState('')
  const [limite, setLimite] = useState(porPagina)
  const resultados = filtrar(vitrine, busca, categoria, condicao)
  const visiveis = resultados.slice(0, limite)
  function limpar() { setBusca(''); setCategoria(''); setCondicao(''); setLimite(porPagina) }

  return <section id="motos" className="wrap secao catalogo" data-entrada="">
    <div className="topo">
      <h2>Nossas motos</h2>
      <label className="busca">
        <Search size={20} />
        <input type="search" aria-label="Buscar moto" placeholder="Buscar por modelo" value={busca}
          onChange={e => { setBusca(e.target.value); setLimite(porPagina) }} />
      </label>
    </div>
    <div className="ferramentas">
      {categorias.length > 1 && <div className="filtros" role="group" aria-label="Categoria">
        {['', ...categorias].map(c => <button key={c} aria-pressed={categoria === c} onClick={() => { setCategoria(c); setLimite(porPagina) }}>{c || 'Todas'}</button>)}
      </div>}
      {condicoes.length > 1 && <select aria-label="Condição" value={condicao} onChange={e => { setCondicao(e.target.value); setLimite(porPagina) }}>
        <option value="">Todas as condições</option>
        {condicoes.map(c => <option key={c}>{c}</option>)}
      </select>}
    </div>
    <div className="resumo">
      <span role="status">{resultados.length} {resultados.length === 1 ? 'modelo' : 'modelos'}</span>
      {ilustrativa && <p>Modelos citados no Instagram da loja. Fotos ilustrativas. Disponibilidade a confirmar.</p>}
    </div>
    <div className="grade" id="lista-motos">
      {visiveis.map(m => <button key={m.id} className="card" onClick={() => abrir(m)}
        onPointerMove={inclinar} onPointerLeave={e => {
          e.currentTarget.style.removeProperty('--ry')
          e.currentTarget.style.removeProperty('--rx')
        }}>
        <span className="foto" data-foto={m.id}><Capa moto={m}/>{(m.condicao || m.categoria) && <span className="tag">{m.condicao ?? rotulos[m.categoria ?? ''] ?? m.categoria}</span>}</span>
        <span className="info"><strong>{m.nome}</strong>
          {!ilustrativa && <small>{m.ano ?? 'Ano ' + pendente} · {m.km == null ? 'Km ' + pendente : m.km.toLocaleString('pt-BR') + ' km'}</small>}
          <span>{preco(m)}</span>
          <span className="detalhar">Ver detalhes <ArrowUpRight size={18} /></span>
        </span>
      </button>)}
      {!resultados.length && <div className="vazio"><strong>Nenhuma moto encontrada</strong>
        <p>Experimente outro nome ou consulte a loja sobre o modelo que procura.</p>
        <button className="btn linha" onClick={limpar}>Limpar filtros</button> <a href="#interesse" className="btn">Tenho interesse</a>
      </div>}
    </div>
    {visiveis.length < resultados.length && <div className="mais-motos">
      <span>Exibindo {visiveis.length} de {resultados.length}</span>
      <button className="btn linha" aria-controls="lista-motos" onClick={() => {
        setLimite(l => l + porPagina)
        requestAnimationFrame(() => document.querySelectorAll<HTMLButtonElement>('#lista-motos .card')[limite]?.focus({ preventScroll: true }))
      }}>Ver mais motos <ChevronDown size={18} /></button>
    </div>}
  </section>
}

export function Detalhe({ moto, fechar, selecionar }: { moto: Moto; fechar: () => void; selecionar: (m: Moto) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [atual, setAtual] = useState(0)
  const fotos = moto.fotos
  const mover = (n: number) => { if (fotos.length) setAtual(a => (a + n + fotos.length) % fotos.length) }
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])

  return <dialog ref={dialog} aria-labelledby="modelo" onCancel={fechar}
    onClick={e => { if (e.target === e.currentTarget) fechar() }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') mover(-1)
      if (e.key === 'ArrowRight') mover(1)
    }}>
    <div className="modal">
      <button className="icone fechar" aria-label="Fechar detalhes" onClick={fechar}><X /></button>
      <div className="galeria">
        {fotos.length ? <img src={fotos[atual]} alt={moto.nome + ', foto ' + (atual + 1)} /> : <span>Foto {pendente}</span>}
        {fotos.length > 1 && <>
          <button className="icone" aria-label="Foto anterior" onClick={() => mover(-1)}><ChevronLeft /></button>
          <button className="icone" aria-label="Próxima foto" onClick={() => mover(1)}><ChevronRight /></button>
        </>}
      </div>
      <div className="dados">
        {fotos.length > 1 && <div className="miniaturas">{fotos.map((f,i) =>
          <button key={f} onClick={() => setAtual(i)} aria-pressed={i === atual} aria-label={'Ver foto ' + (i+1)}><img src={f} alt="" /></button>)}</div>}
        <h2 id="modelo">{moto.nome}</h2>
        <strong>{preco(moto)}</strong>
        <dl>
          <div><dt>Ano</dt><dd>{moto.ano ?? pendente}</dd></div>
          <div><dt>Quilometragem</dt><dd>{moto.km == null ? pendente : moto.km.toLocaleString('pt-BR') + ' km'}</dd></div>
          <div><dt>Condição</dt><dd>{moto.condicao ?? pendente}</dd></div>
        </dl>
        {ilustrativa && <p className="aviso">Fotos ilustrativas. Versão, cor e disponibilidade a confirmar.</p>}
        <button className="btn" onClick={() => selecionar(moto)}>Tenho interesse <ArrowRight size={20}/></button>
      </div>
    </div>
  </dialog>
}
