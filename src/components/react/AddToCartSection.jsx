import React, { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { LINE_SURCHARGE } from '../../data/products';

const DIETARY_LINES = ['Vegana', 'Gluten Free', 'Stevia'];

export default function AddToCartSection({ product }) {
    const addItem = useCartStore(state => state.addItem);
    const [selectedSize, setSelectedSize] = useState(product.pricing.sizes[0]?.name || '');
    const [selectedLines, setSelectedLines] = useState([]);
    const [qty, setQty] = useState(1);

    const availableSizes = product.pricing.sizes;
    const activeSizeObj = availableSizes.find(s => s.name === selectedSize) || availableSizes[0];
    const lineExtra = selectedLines.length * LINE_SURCHARGE;
    const finalPrice = (activeSizeObj?.price || 0) + lineExtra;

    const handleLineToggle = (line) => {
        setSelectedLines(prev =>
            prev.includes(line) ? prev.filter(l => l !== line) : [...prev, line]
        );
    };

    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: finalPrice,
            qty: qty,
            size: selectedSize,
            line: selectedLines.length > 0 ? selectedLines.join(' + ') : 'Integral'
        });
        alert('Producto agregado a tu cesta!');
    };

    return (
        <div className="mt-8 space-y-8">
            <div className="text-3xl font-light text-[#31470b] mb-6">
                {formatter.format(finalPrice)}
            </div>

            <div>
                <h4 className="text-sm font-semibold text-[#31470b] mb-3 uppercase tracking-wider">Línea</h4>
                <div className="flex flex-wrap gap-2">
                    {DIETARY_LINES.map(line => (
                        <button
                            key={line}
                            onClick={() => handleLineToggle(line)}
                            className={`px-4 py-2 text-sm rounded-full transition-colors border ${selectedLines.includes(line) ? 'bg-stone-800 text-white border-stone-800' : 'bg-transparent text-[#31470b]/70 border-gray-200 hover:border-gray-400'}`}
                        >
                            {line}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h4 className="text-sm font-semibold text-[#31470b] mb-3 uppercase tracking-wider">Tamaño</h4>
                <div className="flex flex-col sm:flex-row gap-3">
                    {availableSizes.map(size => (
                        <button
                            key={size.name}
                            onClick={() => setSelectedSize(size.name)}
                            className={`flex-1 py-3 text-sm rounded border transition-colors ${selectedSize === size.name ? 'bg-stone-800 text-white border-stone-800' : 'bg-transparent text-[#31470b]/70 border-gray-200 hover:border-stone-400'}`}
                        >
                            {size.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <div className="flex items-center border border-gray-300 rounded w-full sm:w-32 justify-between sm:justify-start">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 sm:w-10 h-12 sm:h-10 flex items-center justify-center text-[#31470b]/70 hover:bg-gray-100 transition">-</button>
                    <span className="flex-1 text-center font-medium">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-12 sm:w-10 h-12 sm:h-10 flex items-center justify-center text-[#31470b]/70 hover:bg-gray-100 transition">+</button>
                </div>
                <button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#F1849A] hover:bg-[#e07389] text-white py-4 rounded font-medium tracking-wide uppercase transition shadow-lg shadow-[#F1849A]/30"
                >
                    Añadir al carrito
                </button>
            </div>
            <p className="text-xs text-[#F1849A] font-medium bg-[#F9D0D7]/20 p-3 rounded text-center">
                (Realiza tus pedidos con 3 días de anticipación)
            </p>
        </div>
    );
}
