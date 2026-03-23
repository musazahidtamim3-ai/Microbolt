import './App.css'
import TempHome from './components/TempHome'
import Navbar from './components/Navbar'
import Product from './components/Product'
import { Suspense } from 'react'
import Faq from './components/Faq'
import Offer from './components/Offer'
import Foot from './components/Foot'

const products = fetch("product.json")
  .then(res => res.json())


const offers = fetch('offer.json')  
  .then(res => res.json())



function App() {
  

  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>

      {/* home section  */}
      <section>
        <TempHome></TempHome>
      </section>

      {/* product section  */}
      <section>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <Product key={products.key} products={products}></Product>
        </Suspense>
      </section>

      {/* faq section  */}
      <section>
        <Faq></Faq>
      </section>

      {/* offer section  */}
      <section>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <Offer key={offers.id} offers={offers}></Offer>
        </Suspense>
      </section>

      {/* <Foot></Foot> */}
    </>
  )
}

export default App
