import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { loja } from '../data/config'
import Button from './Button'

const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Cart() {
  const { items, aberto, fechar, add, dec, remove, clear, total } = useCart()

  useEffect(() => {
    if (!aberto) return undefined
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && fechar()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, fechar])

  if (!aberto) return null

  const enviar = () => {
    const linhas = items.map((i) => `${i.qtd}x ${i.nome}`).join('\n')
    const msg = `Olá! Gostaria de fazer este pedido:\n${linhas}\n\nPode confirmar valor, entrega e pagamento?`
    window.open(`https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    clear()
    fechar()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-chocolate/50" onClick={fechar}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Meu pedido"
        className="flex h-full w-full max-w-md flex-col gap-4 bg-cream p-6 text-chocolate"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Meu pedido</h2>
          <button onClick={fechar} className="min-h-12 px-3 font-bold text-ambar hover:text-chocolate">Fechar</button>
        </div>

        {items.length === 0 ? (
          <p className="my-auto text-center">Seu pedido está vazio. Escolha algo no catálogo.</p>
        ) : (
          <ul className="flex flex-1 flex-col gap-3 overflow-y-auto">
            {items.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-4">
                <div>
                  <p className="font-bold">{i.nome}</p>
                  <p className="text-sm">{i.preco != null ? moeda(i.preco * i.qtd) : 'Preço a confirmar'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button aria-label={`Diminuir ${i.nome}`} onClick={() => dec(i.id)} className="size-11 rounded-full bg-caramelo font-bold">−</button>
                  <span aria-live="polite" className="w-6 text-center">{i.qtd}</span>
                  <button aria-label={`Aumentar ${i.nome}`} onClick={() => add(i)} className="size-11 rounded-full bg-caramelo font-bold">+</button>
                  <button aria-label={`Remover ${i.nome}`} onClick={() => remove(i.id)} className="min-h-11 px-2 text-sm text-ambar underline">Remover</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-caramelo pt-4">
            {total > 0 && <p className="text-lg font-bold">Subtotal: {moeda(total)}</p>}
            <Button onClick={enviar}>Enviar pedido pelo WhatsApp</Button>
          </div>
        )}
      </aside>
    </div>
  )
}
