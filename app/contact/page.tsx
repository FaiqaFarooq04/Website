import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker
} from "react-icons/hi";

export default function Contact() {
  return (
    <>

    <section className="pt-28 pb-20 bg-green-100">

  <div className="max-w-7xl mx-auto px-6 text-center">

    <p className="uppercase tracking-[0.3em] text-[#01796F] font-semibold">
      Mumtaz Food Industries
    </p>

    <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight opacity-0 animate-fadeUp">

      <span className="block text-black">
        Let's Connect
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
        We're Here To Help
      </span>

    </h1>

    <p className="max-w-3xl mx-auto mt-6 text-lg text-black/80">
      Whether you're a distributor, retailer, or customer,
      our team is ready to assist you with product inquiries,
      partnerships, and support.
    </p>

  </div>

</section>
    

    <section className="py-16 bg-green-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-8">

      {/* Contact Information */}

      <div className="bg-white rounded-3xl shadow-lg p-8 max-w-md self-start">

  <div className="space-y-6">

    <div className="flex items-center gap-4">

      <HiOutlinePhone
    className="text-[#01796F] text-xl flex-shrink-0"
  />
      <div>
        <h3 className="font-semibold text-[#01796F]">
          Call Us
        </h3>

        <p className="text-gray-600">
          +92 300 1234567
        </p>
      </div>

    </div>

    <div className="flex items-center gap-4">

      <HiOutlineMail
    className="text-[#01796F] text-xl flex-shrink-0"
  />
      <div>
        <h3 className="font-semibold text-[#01796F]">
          Email Us
        </h3>

        <p className="text-gray-600">
          info@mumtazfoods.com
        </p>
      </div>

    </div>

    <div className="flex items-center gap-4">

      <HiOutlineLocationMarker
    className="text-[#01796F] text-xl flex-shrink-0"
  />
      <div>
        <h3 className="font-semibold text-[#01796F]">
          Location
        </h3>

        <p className="text-gray-600">
          Karachi, Pakistan
        </p>
      </div>

    </div>

  </div>

</div>

      {/* Contact Form */}

      <form className="bg-white shadow-lg rounded-3xl p-10">

        <div className="space-y-6">

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-4
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-4
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Phone
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-4
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Message
            </label>

            <textarea
              placeholder="Write your message"
              rows={5}
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-4
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
              "
            />
          </div>

          <a
  href="https://wa.me/92300?text=Hello, I want to contact Mumtaz Foods"
  target="_blank"
  className="block text-center bg-green-500 text-white py-4 rounded-xl"
>
  Send via WhatsApp
</a>

        </div>

      </form>

    </div>

  </div>

</section>

    </>
  );
}