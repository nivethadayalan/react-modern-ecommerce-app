const Footer = () => {
  return (
    <footer className="bg-black text-white mt-10 py-10 px-5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        
        <div>
          <h2 className="text-2xl font-bold">ShopEasy</h2>

          <p className="mt-3 text-gray-400">
            Modern React Ecommerce Website
          </p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Shop</li>
            <li>Cart</li>
            <li>Checkout</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">
            Contact
          </h3>

          <p className="text-gray-400">
            support@shopeasy.com
          </p>

          <p className="text-gray-400 mt-2">
            +91 9876543210
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 border-t border-gray-700 pt-5">
        © 2026 ShopEasy. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer