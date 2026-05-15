import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext)

  const total = cartItems.reduce(
    (acc, item) => acc + item.price,
    0
  )

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-5">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <h2>No Items In Cart</h2>
      ) : (
        <div className="grid gap-5">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded shadow flex items-center justify-between"
            >
              <div className="flex items-center gap-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-20 w-20 object-contain"
                />

                <div>
                  <h2 className="font-bold">
                    {item.title}
                  </h2>

                  <p>${item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(index)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="text-right text-2xl font-bold mt-5">
            Total: ${total.toFixed(2)}
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart