import {
  FaAward,
  FaShieldAlt,
  FaLeaf,
} from "react-icons/fa";

export default function About() {
  return (
    <main>
      <section
        className="pt-40 pb-24 bg-green-100"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[0.3em] text-[#01796F] font-semibold mb-4">
            Mumtaz Food Industries
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight opacity-0 animate-fadeUp">
            <span className="block text-black">
              Trusted Producers of
            </span>
            <span className="
              block
              mt-2
              bg-gradient-to-r
              from-orange-500
              to-[#01796F]
              bg-clip-text
              text-transparent
            ">
              Premium Food Products
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-black/80 leading-relaxed">
            Mumtaz Food Industries is dedicated to delivering high-quality food
            products that meet the highest standards of taste, safety, and hygiene.
            Through modern manufacturing practices, premium ingredients, and a
            commitment to continuous innovation, we create products that families
            trust and businesses rely on every day.
          </p>

        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <img
                src="/mfi.jpg"
                alt="Factory"
                className="h-[350px] w-full object-cover rounded-3xl shadow-xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#01796F]">
                Who We Are
              </h2>

              <p className="mt-6 text-black leading-relaxed">
                Mumtaz Food Industries is committed to producing premium food
                products that meet international quality standards.
              </p>
              <p className="mt-4 text-black leading-relaxed">
                With a focus on innovation, hygiene, and customer satisfaction,
                we continuously strive to deliver products that families can trust.
              </p>
              <p className="mt-4 text-black leading-relaxed">
                Our modern manufacturing processes and quality control measures ensure
                consistency, freshness, and excellence in every product.
              </p>

            </div>

          </div>

        </div>
      </section>

      <section className="py-24 bg-orange-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold text-[#01796F]">
                Our Mission
              </h3>

              <p className="mt-4 text-gray-600">
                To provide safe, hygienic, and premium-quality food products
                that enrich everyday life.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold text-[#01796F]">
                Our Vision
              </h3>

              <p className="mt-4 text-gray-600">
                To become a leading food manufacturer recognized for quality,
                innovation, and customer trust.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#01796F]">
            Why Choose Us
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
            We are committed to delivering premium food products through quality,
            innovation, hygiene, and customer satisfaction.
          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <FaAward className="text-5xl text-orange-500 mx-auto" />

              <h3 className="mt-4 text-xl font-bold text-[#01796F]">
                Premium Quality
              </h3>

              <p className="mt-3 text-gray-600">
                Carefully selected ingredients processed under strict quality standards.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <FaShieldAlt className="text-5xl text-orange-500 mx-auto" />

              <h3 className="mt-4 text-xl font-bold text-[#01796F]">
                Hygiene First
              </h3>

              <p className="mt-3 text-gray-600">
                Advanced manufacturing practices ensure safe and hygienic products.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <FaLeaf className="text-5xl text-orange-500 mx-auto" />

              <h3 className="mt-4 text-xl font-bold text-[#01796F]">
                Fresh Ingredients
              </h3>

              <p className="mt-3 text-gray-600">
                We source quality ingredients to maintain freshness and taste.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Core Values */}
      <section className="py-24 bg-orange-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#01796F]">
            Our Core Values
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
            The principles that guide every decision we make and every product we deliver.
          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-orange-500">
                Integrity
              </h3>

              <p className="mt-4 text-gray-600">
                We operate with honesty, transparency, and accountability in every decision.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-orange-500">
                Excellence
              </h3>

              <p className="mt-4 text-gray-600">
                We strive to exceed expectations through continuous improvement and quality.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-orange-500">
                Customer Focus
              </h3>

              <p className="mt-4 text-gray-600">
                Customer satisfaction remains at the heart of everything we do.
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}