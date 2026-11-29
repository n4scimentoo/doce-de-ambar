import { loja } from '../data/config'
import Button from './Button'

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-360 flex-col items-center gap-12 px-5 py-12 md:px-16 lg:flex-row lg:py-16">
      <div className="flex flex-1 flex-col gap-6">
        <p className="font-bold text-ambar">Bolos, trufas e doces</p>
        <h1 className="font-display text-5xl font-bold leading-[1.05] text-chocolate lg:text-6xl">
          Doces feitos à mão, entregues na sua porta.
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-chocolate">
          Bolos para celebrar, trufas para presentear e doces para adoçar qualquer dia. {loja.fraseMarca}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button as="a" href="#catalogo">Ver catálogo</Button>
          <Button as="a" href="#catalogo" variant="escuro">Encomendar bolo</Button>
        </div>
      </div>
      <div className="w-full flex-1">
        {loja.fotoHero ? (
          <img src={loja.fotoHero} alt="Bolo e trufas da Doce de Âmbar" className="h-130 w-full rounded-3xl object-cover" />
        ) : (
          <div className="flex h-130 items-center justify-center rounded-3xl border-2 border-dashed border-ambar bg-caramelo p-3 text-center text-sm text-chocolate">
            FOTO PRINCIPAL: bolo e trufas
          </div>
        )}
      </div>
    </section>
  )
}
