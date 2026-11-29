export interface Product {
  id: string
  nome: string
  descricao: string
  preco: number | null
  prefixo?: string
  foto: string | null
  orcamento?: boolean
}

export interface CartItem {
  id: string
  nome: string
  preco: number | null
  qtd: number
}

export interface Loja {
  nome: string
  whatsapp: string
  instagram: string
  endereco: string
  fraseMarca: string
  logo: string | null
  fotoHero: string | null
  fotoDona: string | null
  nomeDona: string
  historiaDona: string
}

export interface Passo {
  titulo: string
  texto: string
}
