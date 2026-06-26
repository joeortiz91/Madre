import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export default function CartFlyout({ isOpen, onClose }) {
    const items = useCartStore((state) => state.items);
    const removeItem = useCartStore((state) => state.removeItem);

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!isOpen || !mounted) return null;

    const flyoutContent = (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col translate-x-0 transition-transform">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-[#31470b]">Tu Cesta</h2>
                    <button onClick={onClose} className="p-2 text-stone-400 hover:text-[#31470b] transition">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                    {items.length === 0 ? (
                        <p className="text-center text-[#31470b]/60 mt-10 font-light">Tu cesta está vacía. ¡Agrega un delicioso pastel!</p>
                    ) : (
                        items.map((item, index) => (
                            <div key={`${item.id}-${item.size}-${item.line}`} className="flex gap-4 items-center">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                                <div className="flex-grow">
                                    <h4 className="text-sm font-medium text-[#31470b]">{item.name}</h4>
                                    <p className="text-xs text-[#31470b]/60">{item.size} • {item.line}</p>
                                    <div className="flex justify-between items-center mt-2">
                                        <span className="text-sm text-[#F1849A] font-semibold">{formatter.format(item.price)} x {item.qty}</span>
                                    </div>
                                </div>
                                <button onClick={() => removeItem(index)} className="text-stone-300 hover:text-red-500 transition">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="p-6 bg-stone-50 border-t border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-[#31470b]/70">Subtotal</span>
                            <span className="text-lg font-bold text-[#31470b]">{formatter.format(subtotal)}</span>
                        </div>
                        <p className="text-xs text-center text-[#F1849A] font-medium mb-4 bg-[#F9D0D7]/20 p-2 rounded">
                            (Realiza tus pedidos con 3 días de anticipación)
                        </p>
                        <a href="/carrito" className="block w-full bg-stone-900 text-white text-center py-3 rounded hover:bg-[#F1849A] transition font-medium tracking-wide">
                            Proceder al Pago
                        </a>
                    </div>
                )}
            </div>
        </div>
    );

    return createPortal(flyoutContent, document.body);
}
