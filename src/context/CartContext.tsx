import { createContext, useContext, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem } from '../types'

type NovoItem = Omit<CartItem, 'qtd'>

type Action =
  | { type: 'add'; item: NovoItem }
  | { type: 'dec'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'clear' }

interface CartContextValue {
  items: CartItem[]
  aberto: boolean
  total: number
  count: number
  add: (item: NovoItem) => void
  dec: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  abrir: () => void
  fechar: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function reducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'add': {
      const found = items.find((i) => i.id === action.item.id)
      if (found) return items.map((i) => (i.id === found.id ? { ...i, qtd: i.qtd + 1 } : i))
      return [...items, { ...action.item, qtd: 1 }]
    }
    case 'dec':
      return items
        .map((i) => (i.id === action.id ? { ...i, qtd: i.qtd - 1 } : i))
        .filter((i) => i.qtd > 0)
    case 'remove':
      return items.filter((i) => i.id !== action.id)
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [])
  const [aberto, setAberto] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const total = items.reduce((s, i) => s + (i.preco ?? 0) * i.qtd, 0)
    return {
      items,
      aberto,
      total,
      count: items.reduce((s, i) => s + i.qtd, 0),
      add: (item) => {
        dispatch({ type: 'add', item })
        setAberto(true)
      },
      dec: (id) => dispatch({ type: 'dec', id }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      abrir: () => setAberto(true),
      fechar: () => setAberto(false),
    }
  }, [items, aberto])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>')
  return ctx
}
