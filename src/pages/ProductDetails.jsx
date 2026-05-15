import { useParams } from 'react-router-dom'
import { useEffect, useState, useContext } from 'react'
import Loader from '../components/Loader'
import { CartContext } from '../context/CartContext'

const ProductDetails = () => {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const { addToCart } = useContext(CartContext)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
  }, [id])

  if (!product) {
    return <Loader />
  }

  return (
    <div className="max-w-6xl mx-auto p-5 grid md:grid-cols-2 gap-10">
      <div>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-96 object-contain bg-white p-5 rounded"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {product.title}
        </h1>

        <p className="mt-5 text-gray-600">
          {product.description}
        </p>

        <h2 className="text-3xl font-bold text-green-600 mt-5">
          ${product.price}
        </h2>

        <button
          onClick={() => addToCart(product)}
          className="mt-5 bg-black text-white px-6 py-3 rounded"
        >
          Add To Cart
        </button>
      </div>
    </div>
  )
}

export default ProductDetails