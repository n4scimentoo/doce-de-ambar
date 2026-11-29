import { useCart } from '../context/CartContext'
import { loja } from '../data/config'
import Button from './Button'
import type { Product } from '../types'

const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { nome, descricao, preco, prefixo, foto, orcamento } = product

  const pedirOrcamento = () => {
    const msg = `Olá! Gostaria de um orçamento para: ${nome}.`
    window.open(`https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-cream">
      {foto ? (
        <img src={foto} alt={nome} loading="lazy" className="h-56 w-full object-cover" />
      ) : (
        <div className="flex h-56 items-center justify-center border-b-2 border-dashed border-ambar bg-caramelo p-3 text-center text-sm text-chocolate">
          FOTO: {nome}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-2xl font-bold text-chocolate">{nome}</h3>
        <p className="text-chocolate">
          {descricao}
          {!orcamento && ` ${prefixo ?? ''} ${preco != null ? moeda(preco) : '[R$ __]'}`}
        </p>
        <Button
          className="mt-auto"
          onClick={orcamento ? pedirOrcamento : () => add({ id: product.id, nome, preco })}
        >
          {orcamento ? 'Pedir orçamento' : 'Adicionar'}
        </Button>
      </div>
    </article>
  )
}
