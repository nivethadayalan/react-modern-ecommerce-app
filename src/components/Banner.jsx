const Banner = () => {
  return (
    <section className="bg-black text-white py-20 px-5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10">
        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Discover Modern Fashion For Everyone
          </h1>

          <p className="mt-5 text-lg text-gray-300">
            Shop trendy clothes, electronics, accessories and more with the best prices.
          </p>

          <button className="mt-8 bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
            alt="banner"
            className="rounded-2xl h-[400px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default Banner