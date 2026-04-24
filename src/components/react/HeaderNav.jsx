import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import CartFlyout from './CartFlyout';
import AuthModal from './AuthModal';

export default function HeaderNav() {
    const [cartOpen, setCartOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    
    // Zustand logic mapped
    const cartItems = useCartStore((state) => state.items);
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    // To prevent hydration warnings with zunstand persist we only compute on mount
    useEffect(() => {
        setMounted(true);
    }, []);

    // Close menu when route changes (simplified by just checking clicks)
    const handleMenuClick = () => {
        setMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between relative">
                
                {/* Mobile Menu Button */}
                <div className="flex-1 md:hidden">
                    <button 
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-stone-600 hover:text-amber-700 transition p-1"
                    >
                        {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
                    </button>
                </div>

                <a href="/" className="flex-[2] md:flex-none flex justify-center md:justify-start items-center" onClick={handleMenuClick}>
                    <img src="/Logo_Madre.png" alt="Madre" className="h-14 md:h-18 w-auto" />
                </a> 

                <nav className="hidden md:flex gap-10 text-sm font-medium tracking-wide uppercase text-stone-600 absolute left-1/2 -translate-x-1/2">
                    <a href="/" className="hover:text-amber-700 transition">Inicio</a>
                    <a href="/categoria/por-mi-madre" className="hover:text-amber-700 transition">Por Mi Madre</a>
                    <a href="/categoria/amor-de-madre" className="hover:text-amber-700 transition">Amor De Madre</a>
                    <a href="/sobre-nosotros" className="hover:text-amber-700 transition">Sobre Nosotros</a>
                </nav>

                <div className="flex-1 md:flex-none flex items-center justify-end gap-3 md:gap-6">
                    <button 
                        onClick={() => {
                            if (user) logout();
                            else setAuthOpen(true);
                            setMenuOpen(false);
                        }}
                        className="text-stone-600 hover:text-amber-700 transition flex items-center gap-2 text-sm"
                    >
                        <User size={24} strokeWidth={1.5} />
                        {mounted && user && <span className="hidden md:inline font-medium">{user.name}</span>}
                    </button>
                    
                    <button 
                        onClick={() => { setCartOpen(true); setMenuOpen(false); }}
                        className="text-stone-600 hover:text-amber-700 transition relative"
                    >
                        <ShoppingBag size={24} strokeWidth={1.5} />
                        {mounted && itemCount > 0 && (
                            <span className="absolute -top-1.5 -right-2 bg-amber-700 text-white text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-bold">
                                {itemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div className="absolute top-20 left-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-lg md:hidden flex flex-col z-50">
                    <nav className="flex flex-col py-2 px-6 gap-2 text-sm font-medium tracking-wide uppercase text-stone-600">
                        <a href="/" onClick={handleMenuClick} className="hover:text-amber-700 transition py-4 border-b border-gray-100 flex justify-between items-center">
                            Inicio <span className="text-gray-300">&rarr;</span>
                        </a>
                        <a href="/categoria/por-mi-madre" onClick={handleMenuClick} className="hover:text-amber-700 transition py-4 border-b border-gray-100 flex justify-between items-center">
                            Por Mi Madre <span className="text-gray-300">&rarr;</span>
                        </a>
                        <a href="/categoria/amor-de-madre" onClick={handleMenuClick} className="hover:text-amber-700 transition py-4 border-b border-gray-100 flex justify-between items-center">
                            Amor De Madre <span className="text-gray-300">&rarr;</span>
                        </a>
                        <a href="/sobre-nosotros" onClick={handleMenuClick} className="hover:text-amber-700 transition py-4 flex justify-between items-center">
                            Sobre Nosotros <span className="text-gray-300">&rarr;</span>
                        </a>
                    </nav>
                </div>
            )}

            <CartFlyout isOpen={cartOpen} onClose={() => setCartOpen(false)} />
            <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
        </header>
    );
}
