import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-52 w-full object-contain"
      />

      <h2 className="font-bold mt-4 line-clamp-2">
        {product.title}
      </h2>

      <p className="text-green-600 font-bold mt-2">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-4">
        <Link
          to={`/product/${product.id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          View
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard