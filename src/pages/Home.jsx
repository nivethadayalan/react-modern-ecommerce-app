import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import Banner from '../components/Banner'
import Footer from '../components/Footer'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <Loader />
  }

  return  (
    <>
    <Banner />
   
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
    <Footer />
     </>
  )
}

export default Home