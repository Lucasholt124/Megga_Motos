import type { Moto } from './data/loja'
import { pendente } from './data/loja'

export function WhatsApp() {
  return <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M20.6 3.5A11.7 11.7 0 0 0 2 17.6L.3 23.7l6.3-1.6a11.7 11.7 0 0 0 14-18.6ZM12.3 21.4a9.7 9.7 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.7 9.7 0 1 1 8.4 4.7Z"/>
    <path d="M9.4 6.8c-.3-.7-.6-.7-1-.7h-.7c-.3 0-.7.1-1 .5-.4.5-1.3 1.4-1.3 3.1 0 1.8 1.4 3.5 1.6 3.8.2.2 2.7 4.2 6.6 5.5 3.3 1.1 4.2-.1 4.8-.7.5-.5.8-1.9.6-2.3-.1-.2-.4-.3-.7-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2l-1.2 1.4c-.2.3-.4.3-.8.1-2.3-1.1-3.4-2.3-4.3-3.8-.2-.3 0-.5.1-.7l.9-1.1c.2-.3.2-.5.1-.8z" transform="translate(1 0) scale(.92)"/>
  </svg>
}

export function Capa({ moto, principal = false }: { moto: Moto; principal?: boolean }) {
  return moto.fotos[0] ? <img className={moto.fundo === 'branco' ? 'studio' : moto.fundo ?? 'original'}
    src={moto.fotos[0]} alt={moto.nome} loading={principal ? 'eager' : 'lazy'} fetchPriority={principal ? 'high' : 'auto'} />
    : <span>Foto {pendente}</span>
}

