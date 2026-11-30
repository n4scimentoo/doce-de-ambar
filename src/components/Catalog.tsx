import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function Catalog() {
  return (
    <section id="catalogo" className="bg-white px-5 py-20 md:px-16">
      <div className="mx-auto max-w-360">
        <h2 className="font-display text-4xl font-bold text-chocolate">Nosso catálogo</h2>
        <p className="mb-10 mt-3 text-lg text-chocolate">Escolha seus favoritos. Preços e sabores variados para a sua vontade de comer doce!</p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
