import React, { useState } from 'react';
import { useCartStore } from '../../store/cartStore';

export default function AddToCartSection({ product }) {
    const addItem = useCartStore(state => state.addItem);
    const [selectedLine, setSelectedLine] = useState('Default');
    const [selectedSize, setSelectedSize] = useState('');
    const [qty, setQty] = useState(1);

    const isIntegral = selectedLine === 'Integral';
    const currentPricing = isIntegral ? product.pricing.integral : product.pricing.standard;
    const availableSizes = currentPricing.sizes;

    // Set default size
    if (!selectedSize && availableSizes.length > 0) {
        setSelectedSize(availableSizes[0].name);
    }
    
    // Auto adjust on type toggle
    React.useEffect(() => {
       const newSizes = isIntegral ? product.pricing.integral.sizes : product.pricing.standard.sizes;
       if (!newSizes.find(s => s.name === selectedSize)) {
           setSelectedSize(newSizes[0].name);
       }
    }, [selectedLine, isIntegral, product.pricing, selectedSize]);

    const activeSizeObj = availableSizes.find(s => s.name === selectedSize) || availableSizes[0];
    let finalPrice = activeSizeObj.price;
    
    // Combining lines logic (+10000) inside default standard pricing
    // We will just assume if "Default" is selected, the user can pick from Vegana/GlutenFree/Stevia.
    // For simplicity, we create a multi-select for standard lines if not Integral.
    const [subLines, setSubLines] = useState([product.lines.filter(l => l !== 'Integral')[0]]);

    const handleSubLineToggle = (line) => {
        if (subLines.includes(line)) {
            if (subLines.length > 1) {
                setSubLines(subLines.filter(l => l !== line));
            }
        } else {
            setSubLines([...subLines, line]);
        }
    };

    if (!isIntegral && subLines.length > 1) {
        finalPrice += (subLines.length - 1) * 10000;
    }

    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: finalPrice,
            qty: qty,
            size: selectedSize,
            line: isIntegral ? 'Integral' : subLines.join(' + ')
        });
        
        // Dispatch custom event to open cart, optionally
        alert('Producto agregado a tu cesta!');
    };

    return (
        <div className="mt-8 space-y-8">
            <div className="text-3xl font-light text-[#343E2C] mb-6">
                {formatter.format(finalPrice)}
            </div>

            <div>
                <h4 className="text-sm font-semibold text-[#343E2C] mb-3 uppercase tracking-wider">Tipo de Preparación</h4>
                <div className="flex gap-4">
                    <button 
                        onClick={() => setSelectedLine('Default')}
                        className={`flex-1 py-3 text-sm font-medium rounded border transition ${!isIntegral ? 'border-[#F1849A] bg-[#F9D0D7]/20 text-[#e07389]' : 'border-gray-200 text-[#343E2C]/70 hover:border-gray-300'}`}
                    >
                        Especializada
                    </button>
                    {product.lines.includes('Integral') && (
                        <button 
                            onClick={() => setSelectedLine('Integral')}
                            className={`flex-1 py-3 text-sm font-medium rounded border transition ${isIntegral ? 'border-[#F1849A] bg-[#F9D0D7]/20 text-[#e07389]' : 'border-gray-200 text-[#343E2C]/70 hover:border-gray-300'}`}
                        >
                            Línea Integral
                        </button>
                    )}
                </div>
            </div>

            {!isIntegral && (
                <div>
                    <h4 className="text-sm font-semibold text-[#343E2C] mb-3 uppercase tracking-wider">Línea (Combina por $10.000 c/u)</h4>
                    <div className="flex flex-wrap gap-2">
                        {product.lines.filter(l => l !== 'Integral').map(line => (
                            <button
                                key={line}
                                onClick={() => handleSubLineToggle(line)}
                                className={`px-4 py-2 text-sm rounded-full transition-colors border ${subLines.includes(line) ? 'bg-stone-800 text-white border-stone-800' : 'bg-transparent text-[#343E2C]/70 border-gray-200 hover:border-gray-400'}`}
                            >
                                {line}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <h4 className="text-sm font-semibold text-[#343E2C] mb-3 uppercase tracking-wider">Tamaño</h4>
                <div className="flex flex-col sm:flex-row gap-3">
                    {availableSizes.map(size => (
                        <button
                            key={size.name}
                            onClick={() => setSelectedSize(size.name)}
                            className={`flex-1 py-3 text-sm rounded border transition-colors ${selectedSize === size.name ? 'bg-stone-800 text-white border-stone-800' : 'bg-transparent text-[#343E2C]/70 border-gray-200 hover:border-stone-400'}`}
                        >
                            {size.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <div className="flex items-center border border-gray-300 rounded w-full sm:w-32 justify-between sm:justify-start">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 sm:w-10 h-12 sm:h-10 flex items-center justify-center text-[#343E2C]/70 hover:bg-gray-100 transition">-</button>
                    <span className="flex-1 text-center font-medium">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-12 sm:w-10 h-12 sm:h-10 flex items-center justify-center text-[#343E2C]/70 hover:bg-gray-100 transition">+</button>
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
