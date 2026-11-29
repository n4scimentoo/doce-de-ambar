import { loja } from '../data/config'
import { useCart } from '../context/CartContext'
import Button from './Button'

export default function Header() {
  const { count, abrir } = useCart()
  return (
    <header className="mx-auto flex max-w-360 flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-16">
      {loja.logo ? (
        <img src={loja.logo} alt={loja.nome} className="h-14 w-auto" />
      ) : (
        <span className="font-display text-2xl font-bold text-chocolate">{loja.nome}</span>
      )}
      <nav aria-label="Principal" className="order-3 flex w-full justify-center gap-8 text-ambar md:order-none md:w-auto">
        <a className="hover:text-chocolate" href="#catalogo">Catálogo</a>
        <a className="hover:text-chocolate" href="#como-funciona">Como funciona</a>
        <a className="hover:text-chocolate" href="#sobre">Sobre</a>
      </nav>
      <Button onClick={abrir} aria-label={`Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}`}>
        Meu pedido{count > 0 && ` (${count})`}
      </Button>
    </header>
  )
}
