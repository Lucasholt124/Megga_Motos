import { useState, type FormEvent } from 'react'
import { pagamentos, vitrine, type Pagamento } from './data/loja'
import { identificacao, linkWhatsApp } from './catalogo'
import { WhatsApp } from './UI'

export default function Interesse({ moto, definirMoto }: { moto: string; definirMoto: (valor: string) => void }) {
  const [pagamento, setPagamento] = useState<Pagamento | ''>('')
  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!pagamento) return
    const dados = new FormData(event.currentTarget)
    const link = linkWhatsApp({
      nome: String(dados.get('nome')), moto, pagamento,
      troca: String(dados.get('troca') ?? ''),
    })
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return <section id="interesse" className="pedido">
    <div className="wrap secao" data-entrada="">
      <div>
        <h2>Tenho interesse</h2>
        <p>Escolha a moto e como pretende pagar. Você pode revisar a mensagem no WhatsApp antes de enviar.</p>
      </div>
      <form onSubmit={enviar} autoComplete="off">
        <label>Seu nome
          <input id="nome" name="nome" placeholder="Como podemos te chamar?" required pattern=".*\S.*" maxLength={80} />
        </label>
        <label>Moto de interesse
          <input name="moto" list="modelos" placeholder="Escolha ou digite o modelo" required pattern=".*\S.*" maxLength={180}
            value={moto} onChange={e => definirMoto(e.target.value)} />
          <datalist id="modelos">{vitrine.map(m => <option key={m.id} value={identificacao(m)} />)}</datalist>
        </label>
        <fieldset>
          <legend>Forma de pagamento</legend>
          <div>{Object.entries(pagamentos).map(([chave, texto]) => <label key={chave}>
            <input type="radio" name="pagamento" value={chave} required checked={chave === pagamento}
              onChange={() => setPagamento(chave as Pagamento)} />{texto}
          </label>)}</div>
        </fieldset>
        {pagamento === 'troca' && <label className="troca">Sua moto para troca
          <input name="troca" placeholder="Informe modelo, ano e quilometragem" required pattern=".*\S.*" maxLength={150} />
        </label>}
        <p>Condições a confirmar com a loja. Esta página não salva seus dados.</p>
        <button className="btn" type="submit"><WhatsApp /> Continuar no WhatsApp</button>
      </form>
    </div>
  </section>
}
