import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import CartFlyout from './CartFlyout';
import AuthModal from './AuthModal';

const navLinkClass =
  'relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#F1849A] after:transition-all after:duration-300 hover:after:w-full hover:text-[#F1849A] transition-colors';

export default function HeaderNav() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const cartItems = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[height,background-color,backdrop-filter,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-stone-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-16'
          : 'bg-white/70 backdrop-blur-md border-transparent h-20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between relative">
        {/* Mobile Menu Toggle */}
        <div className="flex-1 md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-stone-500 hover:text-[#F1849A] transition p-1"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Logo */}
        <a
          href="/"
          className="flex-[2] md:flex-none flex justify-center md:justify-start items-center"
          onClick={closeMobileMenu}
        >
          <img
            src="/Logo_Madre.png"
            alt="Madre"
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-12' : 'h-14'}`}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-semibold tracking-wide text-stone-500 absolute left-1/2 -translate-x-1/2">
          <a href="/" className={navLinkClass}>
            Inicio
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`${navLinkClass} flex items-center gap-1 uppercase`}
            >
              Catálogo
              <ChevronDown
                size={16}
                strokeWidth={2}
                className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-lg shadow-lg border border-stone-100 py-2 z-50">
                <a
                  href="/tienda"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm normal-case text-stone-600 hover:text-[#F1849A] hover:bg-stone-50 transition-colors"
                >
                  Ver Catálogo Completo
                </a>
                <div className="border-t border-stone-100 my-1" />
                <a
                  href="/categoria/por-mi-madre"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm normal-case text-stone-600 hover:text-[#F1849A] hover:bg-stone-50 transition-colors"
                >
                  Por Mi Madre
                </a>
                <a
                  href="/categoria/amor-de-madre"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm normal-case text-stone-600 hover:text-[#F1849A] hover:bg-stone-50 transition-colors"
                >
                  Amor de Madre
                </a>
              </div>
            )}
          </div>

          <a href="/sobre-nosotros" className={navLinkClass}>
            Sobre Nosotros
          </a>
        </nav>

        {/* Right Section */}
        <div className="flex-1 md:flex-none flex items-center justify-end gap-3 md:gap-6">
          <button
            onClick={() => {
              if (user) logout();
              else setAuthOpen(true);
              closeMobileMenu();
            }}
            className="text-stone-400 hover:text-[#F1849A] transition flex items-center gap-2 text-sm"
            aria-label={user ? 'Cerrar sesión' : 'Iniciar sesión'}
          >
            <User size={24} strokeWidth={1.5} />
            {mounted && user && (
              <span className="hidden md:inline font-medium">{user.name}</span>
            )}
          </button>

          <button
            onClick={() => {
              setCartOpen(true);
              closeMobileMenu();
            }}
            className="text-stone-400 hover:text-[#F1849A] transition relative"
            aria-label="Carrito de compras"
          >
            <ShoppingBag size={24} strokeWidth={1.5} />
            {mounted && itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#F1849A] text-white text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-bold">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[500px]' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col py-2 px-6 gap-1 bg-white/95 backdrop-blur-xl border-t border-stone-100 text-sm font-semibold tracking-wide uppercase">
          <a
            href="/"
            onClick={closeMobileMenu}
            className="hover:text-[#F1849A] transition py-4 border-b border-stone-100 flex items-center"
          >
            Inicio
          </a>
          <a
            href="/tienda"
            onClick={closeMobileMenu}
            className="hover:text-[#F1849A] transition py-4 border-b border-stone-100 flex items-center"
          >
            Catálogo Completo
          </a>
          <a
            href="/categoria/por-mi-madre"
            onClick={closeMobileMenu}
            className="hover:text-[#F1849A] transition py-4 border-b border-stone-100 flex items-center pl-4"
          >
            Por Mi Madre
          </a>
          <a
            href="/categoria/amor-de-madre"
            onClick={closeMobileMenu}
            className="hover:text-[#F1849A] transition py-4 border-b border-stone-100 flex items-center pl-4"
          >
            Amor de Madre
          </a>
          <a
            href="/sobre-nosotros"
            onClick={closeMobileMenu}
            className="hover:text-[#F1849A] transition py-4 flex items-center"
          >
            Sobre Nosotros
          </a>
        </nav>
      </div>

      <CartFlyout isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
