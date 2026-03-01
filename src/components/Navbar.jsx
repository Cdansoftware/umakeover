import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import brand from "../assets/brand.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🔥 Scroll Background Logic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 Disable Scroll When Mobile Menu Open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // Dynamic Nav Text Color
  const navText = scrolled
    ? "text-gray-800 hover:text-pink-600 transition duration-300"
    : "text-white hover:text-pink-400 transition duration-300";

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/">
            <img src={brand} alt="logo" className="w-36 h-auto pt-1" />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 font-medium">
            <Link to="/" className={navText}>Home</Link>
            <Link to="/about" className={navText}>About</Link>
            <Link to="/service" className={navText}>Services</Link>
            <Link to="/products" className={navText}>Products</Link>
            <Link to="/gallery" className={navText}>Gallery</Link>
            <Link to="/contact" className={navText}>Contact</Link>
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:block">
            <Link
              to="/booking"
              className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X size={28} className={scrolled ? "text-black" : "text-white"} />
              ) : (
                <Menu size={28} className={scrolled ? "text-black" : "text-white"} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg px-6 py-6 space-y-4 transition-all duration-300">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Services", path: "/service" },
            { name: "Products", path: "/products" },
            { name: "Gallery", path: "/gallery" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-gray-800 text-lg font-medium hover:text-pink-600 transition"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/booking"
            onClick={() => setIsOpen(false)}
            className="block text-center bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;