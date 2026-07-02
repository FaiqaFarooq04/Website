"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#01796F] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <Image src="/mfi.jpg" alt="Mumtaz Food Industries Logo" width={50} height={50}/>
            <div className="mt-2 flex flex-col leading-tight">
    <span className="text-lg md:text-xl font-bold text-black">
      Mumtaz Foods
    </span>

    <span className="text-xs md:text-base tracking-[0.3em] text-orange-300">
      INDUSTRIES
    </span>
  </div>

            <p className="mt-4 text-white/80">
              Delivering premium quality food products with international standards of hygiene and trust.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-orange-300">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2 text-white/80">
              <li><Link href="/" className="hover:text-orange-300">Home</Link></li>
              <li><Link href="/about" className="hover:text-orange-300">About</Link></li>
              <li><Link href="/product" className="hover:text-orange-300">Products</Link></li>
              <li><Link href="/contact" className="hover:text-orange-300">Contact</Link></li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h3 className="text-xl font-semibold text-orange-300">
              Connect With Us
            </h3>

            <p className="mt-4 text-white/80">
              Karachi, Pakistan
            </p>

            <p className="text-white/80">
              +92 300 123
            </p>

            <p className="text-white/80">
              info@mumtazfoods.com
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-orange-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-orange-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-orange-500 transition"
              >
                <FaLinkedinIn />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/92300"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-green-500 rounded-full hover:bg-green-600 transition"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-white/70 text-sm">
          © {new Date().getFullYear()} Mumtaz Food Industries. All rights reserved.
        </div>

      </div>
    </footer>
  );
}