import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "EcoMart",
  description: "Eco-friendly products store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-base-100 text-base-content">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
