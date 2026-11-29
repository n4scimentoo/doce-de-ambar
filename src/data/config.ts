import type { Loja, Passo } from '../types'
import bolos from '../assets/bolos.jpg'
import fotoRenata from '../assets/RENATA_CEO.jpg'

// Dados da loja. Substitua os valores entre colchetes pelos reais.
export const loja: Loja = {
  nome: 'Doce de Âmbar',
  whatsapp: '5571982594402',
  instagram: '@docedeambar',
  endereco: 'Rua Bela do Cabral, 217, Edificio Senhor Pedro | Salvador - BA',
  fraseMarca: "Doces feitos com carinho e dedicação, para adoçar seus momentos especiais.",
  logo: null,
  fotoHero: bolos, 
  fotoDona: fotoRenata, 
  nomeDona: 'Renata Sousa',
  historiaDona: 'Sempre apaixonada por doces, eu comecei a fazer bolos e sobremesas para amigos e familiares. Com o tempo, minha paixão se transformou em um negócio, e decidi compartilhar minhas criações com o mundo. Cada doce é feito com ingredientes de alta qualidade e muito amor, garantindo uma experiência única a cada mordida.',
}

export const passos: Passo[] = [
  { titulo: 'Escolha', texto: 'Monte seu pedido pelo catálogo. Encomendas de bolos com 5 dias de antecedência.' },
  { titulo: 'Pague', texto: 'Pagamento por [PIX / CARTÃO / DINHEIRO]. [SINAL DE X% PARA ENCOMENDAS]' },
  { titulo: 'Receba', texto: 'Delivery em [ÁREA DE ENTREGA], taxa [R$ __]. Retirada no local: .' },
]
