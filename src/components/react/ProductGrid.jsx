import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

const LINE_STYLES = {
    'Vegana': 'bg-emerald-100 text-emerald-800',
    'Gluten Free': 'bg-amber-100 text-amber-800',
    'Stevia': 'bg-rose-100 text-rose-700',
    'Integral': 'bg-[#F9D0D7] text-[#343E2C]',
};

const DIETARY_LINES = ['Vegana', 'Gluten Free', 'Stevia'];

const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

function ProductCard({ product }) {
    const addItem = useCartStore(state => state.addItem);
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [isIntegral, setIsIntegral] = useState(false);
    const [selectedLines, setSelectedLines] = useState([DIETARY_LINES[0]]);
    const [selectedSize, setSelectedSize] = useState(() => product.pricing.standard.sizes[0]?.name || '');
    const [qty, setQty] = useState(1);
    const popoverRef = useRef(null);

    const pricing = isIntegral ? product.pricing.integral : product.pricing.standard;
    const sizes = pricing.sizes;

    useEffect(() => {
        const newSizes = isIntegral ? product.pricing.integral.sizes : product.pricing.standard.sizes;
        if (newSizes.length > 0 && !newSizes.find(s => s.name === selectedSize)) {
            setSelectedSize(newSizes[0].name);
        }
    }, [isIntegral]);

    const activeSize = sizes.find(s => s.name === selectedSize) || sizes[0];
    let finalPrice = activeSize?.price || 0;
    if (!isIntegral && selectedLines.length > 1) {
        finalPrice += (selectedLines.length - 1) * 10000;
    }

    const handleLineToggle = (line) => {
        setSelectedLines(prev => {
            if (prev.includes(line)) {
                if (prev.length > 1) return prev.filter(l => l !== line);
                return prev;
            }
            return [...prev, line];
        });
    };

    useEffect(() => {
        if (!isPopoverOpen) return;
        const handler = (e) => {
            if (popoverRef.current && !popoverRef.current.contains(e.target)) {
                setIsPopoverOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [isPopoverOpen]);

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: finalPrice,
            qty,
            size: selectedSize,
            line: isIntegral ? 'Integral' : selectedLines.join(' + ')
        });
        setIsPopoverOpen(false);
    };

    const badgeLines = product.lines.filter(l => l !== 'Integral').slice(0, 3);

    return (
        <div className="group relative">
            <div className="relative overflow-hidden rounded-xl bg-stone-100 aspect-square mb-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <a
                    href={`/producto/${product.id}`}
                    className="absolute inset-0 bg-[#343E2C]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    onClick={(e) => e.stopPropagation()}
                >
                    <span className="text-white text-sm font-medium uppercase tracking-wider bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        Ver producto
                    </span>
                </a>
                {badgeLines.length > 0 && (
                    <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                        {badgeLines.map(l => (
                            <span key={l} className={`${LINE_STYLES[l] || ''} text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold`}>
                                {l}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            <p className="text-xs text-[#F1849A] mb-1 font-semibold tracking-wider uppercase">{product.category}</p>
            <h3 className="font-medium text-[#343E2C] mb-2 truncate">{product.name}</h3>
            <div className="flex items-center justify-between">
                <p className="text-[#343E2C] text-sm">Desde {formatter.format(product.pricing.standard.sizes[1]?.price || product.pricing.standard.sizes[0]?.price)}</p>
                <button
                    onClick={(e) => { e.preventDefault(); setIsPopoverOpen(!isPopoverOpen); }}
                    className="bg-[#F1849A] hover:bg-[#e07389] text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0"
                >
                    <Plus size={18} />
                </button>
            </div>

            {isPopoverOpen && (
                <div
                    ref={popoverRef}
                    className="absolute left-0 right-0 top-full mt-2 bg-white border border-stone-200 rounded-xl shadow-xl p-4 z-50 max-h-[80vh] overflow-y-auto"
                >
                    <div>
                        <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">Tipo</p>
                        <div className="flex gap-2 mb-3">
                            <button
                                onClick={() => setIsIntegral(false)}
                                className={`flex-1 py-2 text-xs font-medium rounded border transition-colors ${!isIntegral ? 'bg-[#343E2C] text-white border-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-300'}`}
                            >
                                Especial
                            </button>
                            <button
                                onClick={() => setIsIntegral(true)}
                                className={`flex-1 py-2 text-xs font-medium rounded border transition-colors ${isIntegral ? 'bg-[#343E2C] text-white border-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-300'}`}
                            >
                                Integral
                            </button>
                        </div>
                    </div>

                    {!isIntegral && (
                        <div>
                            <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">Lineas (+$10.000 c/u)</p>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {DIETARY_LINES.map(line => (
                                    <button
                                        key={line}
                                        onClick={() => handleLineToggle(line)}
                                        className={`px-3 py-1.5 text-[10px] rounded-full border transition-colors ${selectedLines.includes(line) ? 'bg-[#343E2C] text-white border-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-300'}`}
                                    >
                                        {line}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">Tamano</p>
                        <div className="flex gap-1.5 mb-3">
                            {sizes.map(size => (
                                <button
                                    key={size.name}
                                    onClick={() => setSelectedSize(size.name)}
                                    className={`flex-1 py-2 text-xs font-medium rounded border transition-colors ${selectedSize === size.name ? 'bg-[#343E2C] text-white border-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-300'}`}
                                >
                                    {size.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center border border-stone-200 rounded-lg">
                            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-50 transition">-</button>
                            <span className="w-8 text-center text-sm font-medium text-[#343E2C]">{qty}</span>
                            <button onClick={() => setQty(qty + 1)} className="w-8 h-8 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-50 transition">+</button>
                        </div>
                        <span className="text-sm font-semibold text-[#343E2C]">{formatter.format(finalPrice)}</span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-[#F1849A] hover:bg-[#e07389] text-white py-2.5 rounded-lg text-sm font-medium uppercase tracking-wider transition-colors"
                    >
                        Agregar al carrito
                    </button>
                </div>
            )}
        </div>
    );
}

export default function ProductGrid({ products, initialCategory = "Todas", hideFilters = false }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);

    const categories = ["Todas", "Por mi Madre", "Amor de Madre"];

    const filtered = useMemo(() => {
        return products
            .filter(p => {
                const matchCategory = selectedCategory === "Todas" || p.category === selectedCategory;
                const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
                return matchCategory && matchSearch;
            })
            .sort((a, b) => a.name.localeCompare(b.name, 'es'));
    }, [products, selectedCategory, searchQuery]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="relative mb-8">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#343E2C]/40" />
                <input
                    type="text"
                    placeholder="Buscar por nombre..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-stone-200 focus:border-[#F1849A] focus:outline-none text-sm text-[#343E2C] placeholder:text-[#343E2C]/40 transition-colors"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#343E2C]/40 pointer-events-none">
                    <Plus size={18} />
                </div>
            </div>

            {!hideFilters && (
                <div className="flex flex-wrap gap-2 md:gap-3 mb-8">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors ${selectedCategory === cat ? 'bg-[#F1849A] text-white' : 'bg-stone-100 text-[#343E2C]/70 hover:bg-stone-200'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filtered.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-lg text-[#343E2C]/60">No encontramos productos con esos filtros.</p>
                </div>
            )}
        </div>
    );
}
