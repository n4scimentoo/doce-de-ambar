import { loja } from '../data/config'
import Button from './Button'

// Use na Home ou como página /obrigada depois de enviar o pedido.
export default function ThankYou() {
  return (
    <section className="flex flex-col items-center gap-4 bg-chocolate px-5 py-20 text-center text-cream md:px-16">
      <h2 className="font-display text-4xl font-bold">Obrigada pela sua compra!</h2>
      <p className="max-w-xl text-lg leading-relaxed">
        Seu pedido foi recebido e já estamos preparando tudo com carinho. Você receberá a confirmação e o horário de
        entrega pelo WhatsApp.
      </p>
      <Button as="a" variant="claro" href={`https://wa.me/${loja.whatsapp}`} target="_blank" rel="noopener noreferrer">
        Falar no WhatsApp
      </Button>
    </section>
  )
}
