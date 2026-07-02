"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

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
  {
    title: "RSI",
    image: "/raseeli.png",
    description: "High-quality Mumtaz Foods product.",
  },
  {
    title: "SD3D",
    image: "/SD3D.png",
    description: "Nutritious and delicious product from Mumtaz Foods.",
  },
  {
    title: "SIB",
    image: "/SIB.png",
    description: "Trusted quality product for everyday use.",
  },
];

export default function Products() {
  
  const [selectedProduct, setSelectedProduct] = useState(products[0]);

  return (
<main>

    <section className="pt-24 md:pt-28 pb-16 md:pb-24 bg-green-100">

  <div className="max-w-7xl mx-auto px-6">

  <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center">

    <div className="text-center lg:text-left">
    <p className="uppercase tracking-[0.3em] text-[#01796F] font-semibold mb-4">
      Mumtaz Food Industries
    </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight opacity-0 animate-fadeUp">
            <span className="block text-black">
              Discover Our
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
              Premium Product Range
            </span>
          </h1>

    <p className="mt-6 text-lg text-black/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
      Explore our complete range of premium food products manufactured
      with quality ingredients and industry-leading standards.
    </p>

  </div>
 
  <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto">
        <div className="flex flex-col items-center">

            <Swiper onSlideChange={(swiper) =>
  setSelectedProduct(products[swiper.realIndex])
}
              modules={[Pagination, Autoplay]}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              loop={true}
            >
              {products.map((product, index) => (
                <SwiperSlide key={index}>
                  <div onClick={() => setSelectedProduct(product)}
                  className="cursor-pointer h-[360px] sm:h-[430px] md:h-[550px] flex flex-col items-center justify-center p-4">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-[220px] sm:h-[280px] md:h-[400px] object-contain drop-shadow-2xl transition-all duration-500 hover:scale-105"
                    />
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#01796F]">
                      {product.title}
                    </h3>
                    <p className="text-gray-700 mt-2 text-center px-4 max-w-sm mx-auto">
    {product.description}
  </p>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

{/* counter */}
              <div className="text-center text-sm text-gray-500 font-medium mt-4">
  {(products.indexOf(selectedProduct) + 1)
    .toString()
    .padStart(2, "0")}
  {" / "}
  {products.length.toString().padStart(2, "0")}
</div>

            </div>

      </div>

    </div>

  </div>

</section>


<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-12 items-stretch">

      {products.map((product, index) => (

        <div
          key={index}
          className="
            bg-white
            rounded-3xl
            shadow-lg
            border
            border-gray-100
            p-6
            flex
            gap-6
            h-full
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >

          {/* Product Image */}
          <img
            src={product.image}
            alt={product.title}
            className="
              w-32
              h-32
              md:w-40
              md:h-40
              object-contain
              flex-shrink-0
            "
          />

          {/* Product Content */}
          <div className="flex-1 flex flex-col">

            <h3 className="text-2xl font-bold text-[#01796F]">
              {product.title}
            </h3>

            <p className="mt-3 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-auto pt-6 flex justify-end">

              <a
                href={`https://wa.me/923001234567?text=Hello, I am interested in ${product.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  bg-green-500
                  hover:bg-green-600
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  transition
                "
              >
                Order Now
              </a>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

</section>


</main>    
  );
}