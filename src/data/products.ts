import type { Product } from '../types'
import fotoChocolate from  '../assets/bolo6_chocolate.jpg'
import fotoCoco from '../assets/bolo_coco.jpg'
//import fotoCoco from '../assets/bolo_coco.png'
import bolos from '../assets/bolos_prestigio.jpg'

// preco: número (ex.: 12.5) ou null para "a confirmar". foto: caminho em /public ou null.
export const products: Product[] = [
  { id: 'bolos6', nome: 'Pote de 140ml', descricao: 'Sabores: Chocolate, Prestígio, Maracujá, Limão e Coco. Outros sabores sobre encomenda.', preco: 6, prefixo: 'Cada unidade sai à ', foto: fotoChocolate },
  { id: 'bolos10',  nome: 'Pote de 200ml', descricao: 'Sabores: Chocolate, Prestígio, Maracujá, Limão e Coco. Outros sabores sobre encomenda.', preco: 10, prefixo: 'Cada unidade sai à  ', foto: fotoCoco },
  { id: 'festas', nome: 'Encomendas para festas', descricao: 'Orçamento sob consulta', preco: null, orcamento: true, foto: bolos },
]
