const products = [
  {
    title: "Basmati Rice",
    image: "/lays.png",
    description: "Premium quality basmati rice with excellent aroma and taste.",
  },
  {
    title: "Spices",
    image: "/nimko.png",
    description: "Fresh and hygienically packed spices for every kitchen.",
  },
  {
    title: "Flour",
    image: "/peanuts.png",
    description: "Finely milled flour suitable for all baking and cooking needs.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* HERO */}
      <section className="h-screen flex items-center relative">

        <div className="absolute inset-0 bg-gradient-to-r from-green-200 to-[#d0f0c0]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-3xl">

            <p className="uppercase tracking-[0.3em] text-[#01796F] font-semibold mb-4">
      Mumtaz Food Industries
    </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            <span className="text-black">
              Quality In 
            </span>
            {" "}
            <span className="bg-gradient-to-r from-orange-500 to-[#01796f] bg-clip-text text-transparent">
              Every Bite
            </span>

          </h1>

          <p className="mt-6 text-lg max-w-xl text-black/80">
            Delivering hygienic, premium-quality food products with a commitment to excellence, innovation, and customer satisfaction.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">

            <a
              href="/product"
              className="bg-orange-400 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition"
            >
              Explore Products
            </a>

            <a
              href="/contact"
              className="border border-black px-8 py-4 rounded-full font-semibold hover:bg-black hover:text-white transition"
            >
              Contact Us
            </a>

          </div>

          {/* TRUST STRIP */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-black/80">
            <span>✔ ISO Certified</span>
            <span>✔ Hygienic Production</span>
            <span>✔ Export Quality</span>
            <span>✔ 100% Natural Ingredients</span>
          </div>

          </div>
        </div>
      </section>

      <section className="py-24 bg-green-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">

          <h2 className="text-4xl font-bold text-[#01796F]">
            About Mumtaz Food Industries
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
            Mumtaz Food Industries is committed to producing premium quality food products
            with advanced hygiene systems, modern technology, and trusted customer satisfaction.
          </p>

          <a
            href="/about"
            className="inline-block mt-8 text-orange-500 font-semibold"
          >
            Learn More →
          </a>

        </div>
      </section>

      <section className="py-24 bg-orange-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          {/* TITLE */}
          <h2 className="text-4xl font-bold text-center text-[#01796F]">
            Featured Products
          </h2>

          <p className="text-center text-gray-600 mt-3">
            Premium quality selection from Mumtaz Food Industries
          </p>

          {/* PRODUCTS GRID */}
          <div className="grid md:grid-cols-3 gap-10 mt-12">

            {products.map((product) => (
              <div
                key={product.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >

                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-72 object-contain group-hover:scale-110 transition duration-500"
                  />

                  {/* overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="text-2xl font-bold text-[#01796F]">
                    {product.title}
                  </h3>

                  <p className="text-gray-600 mt-2 text-sm">
                    {product.description}
                  </p>

                  {/* BUTTONS */}
                  <div className="mt-5 flex gap-3">

                    {/* ORDER BUTTON */}
                    <a
                      href={`https://wa.me/923001234567?text=${encodeURIComponent(
                        `Hello, I want to order ${product.title}`
                      )}`}
                      target="_blank"
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white text-center py-3 rounded-xl font-semibold transition"
                    >
                      Order Now
                    </a>

                  </div>

                </div>

              </div>
            ))}

          </div>

          <div className="text-center mt-12">
            <a
              href="/product"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition"
            >
              View All Products
            </a>
          </div>

        </div>
      </section>

      <section className="py-24 bg-sky-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <div className="grid md:grid-cols-4 text-center gap-8">

            <div>
              <h2 className="text-4xl font-bold text-[#01796F]">10+</h2>
              <p className="text-orange-600">Years Experience</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#01796F]">50+</h2>
              <p className="text-orange-600">Products</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#01796F]">1000+</h2>
              <p className="text-orange-600">Happy Clients</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#01796F]">20+</h2>
              <p className="text-orange-600">Cities Served</p>
            </div>

          </div>

        </div>
      </section>

      <section className="py-24 bg-slate-100 text-center">
        <h2 className="text-4xl font-bold text-[#01796F]">
          Ready to Work With Us?
        </h2>

        <p className="mt-4 text-gray-600">
          Contact our team today and discover premium food products
          manufactured with quality and trust.
        </p>

        <a
          href="/contact"
          className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition"
        >
          Get In Touch
        </a>

      </section>

    </main>
  );
}
