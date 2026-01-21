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
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* LOGO */}
            <Link
              to="/"
              onClick={scrollToTop}
              className="flex items-center gap-2"
            >
              <span className="text-2xl font-bold text-green-700">
                🏔️ Rivedic
              </span>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" onClick={scrollToTop} className="nav-link">
                Home
              </Link>
              <Link to="/product/1" className="nav-link">
                Shilajit
              </Link>
              <Link to="/benefits" className="nav-link">
                Benefits
              </Link>
              <Link to="/about-us" className="nav-link">
                About Us
              </Link>
              <Link to="/contact-us" className="nav-link">
                Contact
              </Link>
            </nav>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-4">
              <Link
                to="/profile"
                className="text-gray-700 hover:text-green-600 transition"
              >
                <User className="w-6 h-6" />
              </Link>

              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-green-600 transition"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span
                    className="absolute -top-2 -right-2 bg-red-500 text-white
                    text-xs w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="md:hidden text-gray-700"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= BACKDROP ================= */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* ================= MOBILE LEFT DRAWER ================= */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-2xl z-50
        transform transition-transform duration-300 md:hidden
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex flex-col gap-6">
          <button
            onClick={closeMenu}
            className="self-end text-gray-700"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>

          <Link
            to="/"
            onClick={() => {
              scrollToTop();
              closeMenu();
            }}
            className="nav-link"
          >
            Home
          </Link>
          <Link to="/product/1" onClick={closeMenu} className="nav-link">
            Shilajit
          </Link>
          <Link to="/benefits" onClick={closeMenu} className="nav-link">
            Benefits
          </Link>
          <Link to="/about-us" onClick={closeMenu} className="nav-link">
            About Us
          </Link>
          <Link to="/contact-us" onClick={closeMenu} className="nav-link">
            Contact
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Header;
