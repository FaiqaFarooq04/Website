import "./globals.css";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer";

export const metadata = {
  title: "Mumtaz Food Industries",
  description: "Premium Quality Food Products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">

        {/* GLOBAL NAVBAR */}
        <Navbar/>

        {/* PAGE CONTENT */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* GLOBAL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}