import { Link } from "react-router-dom";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "../store/cartStore";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCartStore();

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 shadow-md relative header-glass">
        <div className="container mx-auto px-4 py-3">

          {/* ================= MOBILE HEADER ================= */}
          <div className="flex items-center justify-between md:hidden">

            {/* LEFT MENU BUTTON */}
            <button onClick={() => setIsMenuOpen(true)} className="text-gray-700">
              <Menu className="w-6 h-6" />
            </button>

            {/* CENTER LOGO */}
            <Link
              to="/"
              onClick={scrollToTop}
              className="text-2xl font-bold gradient-text"
            >
              🏔️ Rivedic
            </Link>

            {/* RIGHT ICONS */}
            <div className="flex gap-4 text-gray-700">
              <Link to="/profile" className="hover:text-green-600 transition">
                <User className="w-6 h-6" />
              </Link>

              <Link to="/cart" className="relative hover:text-green-600 transition">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            </div>
          </div>

          {/* ================= DESKTOP HEADER ================= */}
          <div className="hidden md:flex items-center justify-between">

            {/* LEFT NAVIGATION */}
            <nav className="flex gap-8">
              <Link to="/" onClick={scrollToTop} className="nav-link">Home</Link>
              <Link to="/product/1" className="nav-link">Shilajit</Link>
              <Link to="/benefits" className="nav-link">Benefits</Link>
              <Link to="/about-us" className="nav-link">About Us</Link>
              <Link to="/contact-us" className="nav-link">Contact</Link>
            </nav>

            {/* CENTER LOGO */}
            <Link
              to="/"
              onClick={scrollToTop}
              className="text-2xl font-bold gradient-text"
            >
              🏔️ Rivedic
            </Link>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-5 text-gray-700">
              <Link to="/profile" className="hover:text-green-600 transition">
                <User className="w-6 h-6" />
              </Link>

              <Link to="/cart" className="relative hover:text-green-600 transition">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            </div>

          </div>

        </div>
      </header>

      {/* ================= BACKDROP ================= */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={closeMenu}
        />
      )}

      {/* ================= MOBILE LEFT DRAWER ================= */}
      <aside
        className={`mobile-nav-drawer fixed top-0 left-0 h-full w-64 shadow-2xl z-50
        transform transition-transform duration-300
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex flex-col gap-6">

          {/* CLOSE BUTTON */}
          <button onClick={closeMenu} className="self-end text-gray-700">
            <X className="w-6 h-6" />
          </button>

          {/* MOBILE LINKS */}
          <Link to="/" onClick={() => { scrollToTop(); closeMenu(); }} className="nav-link">
            Home
          </Link>
          <Link to="/product/1" onClick={closeMenu} className="nav-link">Shilajit</Link>
          <Link to="/benefits" onClick={closeMenu} className="nav-link">Benefits</Link>
          <Link to="/about-us" onClick={closeMenu} className="nav-link">About Us</Link>
          <Link to="/contact-us" onClick={closeMenu} className="nav-link">Contact</Link>
        </div>
      </aside>
    </>
  );
};

export default Header;
