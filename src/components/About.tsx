import { loja } from '../data/config'

export default function About() {
  return (
    <section id="sobre" className="bg-white px-5 py-20 md:px-16">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-12 lg:flex-row">
        <div className="w-full max-w-sm shrink-0">
          {loja.fotoDona ? (
            <img src={loja.fotoDona} alt={loja.nomeDona} loading="lazy" className="h-115 w-full rounded-3xl object-cover" />
          ) : (
            <div className="flex h-115 items-center justify-center rounded-3xl border-2 border-dashed border-ambar bg-caramelo text-sm text-chocolate">
              FOTO DA DONA
            </div>
          )}
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="font-display text-4xl font-bold text-chocolate">Quem faz cada doce</h2>
          <p className="max-w-prose text-lg leading-relaxed text-chocolate">
            Oi, eu sou {loja.nomeDona}. {loja.historiaDona}
          </p>
          <a href="#catalogo" className="font-bold text-ambar hover:text-chocolate">Conheça os produtos</a>
        </div>
      </div>
    </section>
  )
}
