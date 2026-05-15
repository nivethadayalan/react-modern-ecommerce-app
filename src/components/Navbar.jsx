import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const Navbar = () => {
  const { cartItems } = useContext(CartContext)

  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        ShopEasy
      </Link>

      <div className="flex gap-5">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartItems.length})</Link>
      </div>
    </nav>
  )
}

export default Navbar