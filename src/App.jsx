import { useState } from 'react'
import Catalog from './components/Catalog'
import OrderForm from './components/OrderForm'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [code, setCode] = useState('')
  const order = (c) => { setCode(c); document.getElementById('order').scrollIntoView() }
  return (
    <>
      <header className="bg-beige px-5 pt-14 text-center">
        <p dir="ltr" className="font-serif text-4xl sm:text-6xl">BeautyHouse</p>
        <p className="mt-3 text-lg">جمالك، طقسك الخاص</p>
      </header>
      <main>
        <Catalog onOrder={order} />
        <Reviews />
        <OrderForm code={code} onCodeChange={setCode} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
