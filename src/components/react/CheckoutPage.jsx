import React, { useState, useEffect } from 'react';
import { useCartStore } from '../../store/cartStore';

export default function CheckoutPage() {
    const items = useCartStore((state) => state.items);
    const [mounted, setMounted] = useState(false);

    useEffect(() => { setMounted(true); }, []);

    if (!mounted) return <div className="py-24 text-center text-[#31470b]/60">Cargando...</div>;

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

    return (
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
            <h1 className="text-3xl md:text-4xl font-bold text-[#31470b] mb-10">Resumen de tu Orden</h1>
            
            {items.length === 0 ? (
                <div className="text-center py-20 bg-stone-50 rounded-xl border border-gray-100">
                    <p className="text-[#31470b]/60 mb-6 text-lg">No tienes productos en el carrito.</p>
                    <a href="/tienda" className="inline-block bg-[#F1849A] text-white px-10 py-4 font-semibold tracking-wide uppercase rounded hover:bg-[#e07389] transition">Ir a la tienda</a>
                </div>
            ) : (
                <div className="bg-white border border-gray-100 rounded-xl p-6 md:p-10 shadow-sm text-[#31470b]/70">
                    <div className="space-y-6 flex flex-col">
                        {items.map((item, index) => (
                           <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-gray-100 pb-6">
                                <div className="flex items-start sm:items-center gap-4">
                                    <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="font-semibold text-[#31470b] text-lg mb-1">{item.name}</h3>
                                        <p className="text-xs sm:text-sm">Tamaño: {item.size} • Línea: {item.line}</p>
                                        <p className="text-xs sm:text-sm mt-1 text-[#31470b]/50">Cant: {item.qty} × {formatter.format(item.price)}</p>
                                    </div>
                                </div>
                                <div className="text-xl font-bold text-[#31470b] sm:ml-4 text-right">
                                    {formatter.format(item.price * item.qty)}
                                </div>
                           </div> 
                        ))}
                    </div>
                    
                    <div className="mt-8 pt-8">
                        <div className="flex justify-between items-center mb-8">
                            <span className="text-xl font-medium text-[#31470b]/80">Total a Pagar</span>
                            <span className="text-4xl font-bold text-[#F1849A]">{formatter.format(subtotal)}</span>
                        </div>
                        
                        <div className="bg-red-50 border border-red-100 text-red-800 p-5 rounded-lg mb-8 text-center">
                            <p className="font-semibold uppercase tracking-wider text-sm flex items-center justify-center gap-2">
                                ⚠️ Aviso Importante
                            </p>
                            <p className="text-sm mt-1">(Realiza tus pedidos con 3 días de anticipación)</p>
                            <p className="text-xs mt-2 leading-relaxed">Alerta alimentaria: Nuestros productos pueden contener macadamia, almendras, pistachos y otros frutos secos que pueden causar reacciones alérgicas.</p>
                        </div>
                        
                        <button className="w-full bg-stone-900 text-white py-5 rounded-lg font-bold tracking-widest uppercase hover:bg-[#F1849A] transition shadow-lg shadow-stone-900/10">
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
