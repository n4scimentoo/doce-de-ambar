import Header from '../components/Header'
import Hero from '../components/Hero'
import Catalog from '../components/Catalog'
import About from '../components/About'
import ThankYou from '../components/ThankYou'
import Footer from '../components/Footer'
import Cart from '../components/Cart'

export default function Home() {
  return (
    <div className="min-h-screen bg-cream font-body text-chocolate">
      <Header />
      <main>
        <Hero />
        <Catalog />
        <About />
        <ThankYou />
      </main>
      <Footer />
      <Cart />
    </div>
  )
}
