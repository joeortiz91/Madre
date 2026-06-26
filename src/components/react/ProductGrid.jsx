import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Plus, ShoppingBag, Leaf, Wheat, Droplets } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { LINE_SURCHARGE } from '../../data/products';

const LINE_STYLES = {
    'Vegana': { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: Leaf },
    'Gluten Free': { bg: 'bg-amber-100', text: 'text-amber-800', icon: Wheat },
    'Stevia': { bg: 'bg-rose-100', text: 'text-rose-700', icon: Droplets },
};

const DIETARY_LINES = ['Vegana', 'Gluten Free', 'Stevia'];

const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

function ProductCard({ product, index }) {
    const addItem = useCartStore(state => state.addItem);
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [selectedLines, setSelectedLines] = useState([]);
    const [selectedSize, setSelectedSize] = useState(() => product.pricing.sizes[0]?.name || '');
    const [qty, setQty] = useState(1);
    const [imageLoaded, setImageLoaded] = useState(false);
    const popoverRef = useRef(null);
    const cardRef = useRef(null);

    const sizes = product.pricing.sizes;
    const activeSize = sizes.find(s => s.name === selectedSize) || sizes[0];
    const lineExtra = selectedLines.length * LINE_SURCHARGE;
    const finalPrice = (activeSize?.price || 0) + lineExtra;

    const handleLineToggle = (line) => {
        setSelectedLines(prev =>
            prev.includes(line) ? prev.filter(l => l !== line) : [...prev, line]
        );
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

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: finalPrice,
            qty,
            size: selectedSize,
            line: selectedLines.length > 0 ? selectedLines.join(' + ') : 'Integral'
        });
        setIsPopoverOpen(false);
    };

    const badgeLines = product.lines.filter(l => DIETARY_LINES.includes(l));

    return (
        <div
            ref={cardRef}
            className={`group relative opacity-0 animate-fade-up ${isPopoverOpen ? 'z-30' : 'z-0'}`}
            style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'forwards' }}
        >
            <div className="relative overflow-hidden rounded-2xl bg-stone-100 aspect-square mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500 ease-out group-hover:-translate-y-1">
                {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-200 animate-pulse rounded-2xl" />
                )}
                <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setImageLoaded(true)}
                />
                <a
                    href={`/producto/${product.id}`}
                    className="absolute inset-0 bg-gradient-to-t from-[#31470b]/60 via-[#31470b]/20 to-transparent flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-all duration-400"
                    onClick={(e) => e.stopPropagation()}
                >
                    <span className="text-white text-sm font-medium uppercase tracking-wider bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                        Ver producto
                    </span>
                </a>

                {badgeLines.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {badgeLines.map(l => {
                            const style = LINE_STYLES[l];
                            const Icon = style?.icon;
                            return (
                                <span key={l} className={`${style?.bg || 'bg-stone-200'} ${style?.text || 'text-stone-700'} text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold flex items-center gap-1 shadow-sm`}>
                                    {Icon && <Icon size={10} strokeWidth={2.5} />}
                                    {l}
                                </span>
                            );
                        })}
                    </div>
                )}

                <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsPopoverOpen(!isPopoverOpen); }}
                    className="absolute bottom-3 right-3 w-10 h-10 bg-[#F1849A] hover:bg-[#e07389] text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 hover:scale-110 active:scale-95"
                    aria-label="Agregar al carrito"
                >
                    <Plus size={20} strokeWidth={2.5} />
                </button>
            </div>

            <div className="px-1">
                <h3 className="text-lg font-semibold text-[#31470b] mb-1.5 line-clamp-2 leading-snug">{product.name}</h3>
                <p className="text-[#31470b]/50 text-sm font-medium">
                    Desde {formatter.format(product.pricing.sizes[product.pricing.sizes.length - 1]?.price || 0)}
                </p>
            </div>

            {isPopoverOpen && (
                <div
                    ref={popoverRef}
                    className="absolute left-0 right-0 top-0 bg-white border border-stone-100 rounded-2xl shadow-2xl p-5 z-50 animate-popover-in"
                >
                    <p className="text-sm font-semibold text-[#31470b] mb-4 truncate">{product.name}</p>

                    <div className="mb-4">
                        <p className="text-[11px] font-semibold text-[#31470b]/60 mb-2.5 uppercase tracking-wider">Línea</p>
                        <div className="flex flex-wrap gap-2">
                            {DIETARY_LINES.map(line => {
                                const style = LINE_STYLES[line];
                                const Icon = style?.icon;
                                const isSelected = selectedLines.includes(line);
                                return (
                                    <button
                                        key={line}
                                        onClick={() => handleLineToggle(line)}
                                        className={`px-3 py-1.5 text-[11px] rounded-full border transition-all duration-200 flex items-center gap-1.5 ${
                                            isSelected
                                                ? 'bg-[#31470b] text-white border-[#31470b] shadow-sm'
                                                : 'border-stone-200 text-[#31470b]/70 hover:border-stone-300 hover:bg-stone-50'
                                        }`}
                                    >
                                        {Icon && <Icon size={12} strokeWidth={2} />}
                                        {line}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mb-4">
                        <p className="text-[11px] font-semibold text-[#31470b]/60 mb-2.5 uppercase tracking-wider">Tamaño</p>
                        <div className="flex gap-2">
                            {sizes.map(size => (
                                <button
                                    key={size.name}
                                    onClick={() => setSelectedSize(size.name)}
                                    className={`flex-1 py-2.5 text-xs font-medium rounded-lg border transition-all duration-200 ${
                                        selectedSize === size.name
                                            ? 'bg-[#31470b] text-white border-[#31470b] shadow-sm'
                                            : 'border-stone-200 text-[#31470b]/70 hover:border-stone-300 hover:bg-stone-50'
                                    }`}
                                >
                                    {size.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-4 py-3 border-y border-stone-100">
                        <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 flex items-center justify-center text-[#31470b]/60 hover:bg-stone-50 transition-colors">−</button>
                            <span className="w-9 text-center text-sm font-semibold text-[#31470b]">{qty}</span>
                            <button onClick={() => setQty(qty + 1)} className="w-9 h-9 flex items-center justify-center text-[#31470b]/60 hover:bg-stone-50 transition-colors">+</button>
                        </div>
                        <span className="text-lg font-bold text-[#31470b]">{formatter.format(finalPrice * qty)}</span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-[#F1849A] hover:bg-[#e07389] text-white py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-200 hover:shadow-lg hover:shadow-[#F1849A]/30 active:scale-[0.98]"
                    >
                        Agregar al carrito
                    </button>
                </div>
            )}
        </div>
    );
}

export default function ProductGrid({ products, initialLine = null, hideFilters = false }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLine, setSelectedLine] = useState(initialLine);
    const [key, setKey] = useState(0);

    const filtered = useMemo(() => {
        return products
            .filter(p => {
                const matchLine = !selectedLine || p.lines.includes(selectedLine);
                const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
                return matchLine && matchSearch;
            })
            .sort((a, b) => a.name.localeCompare(b.name, 'es'));
    }, [products, selectedLine, searchQuery]);

    useEffect(() => {
        setKey(prev => prev + 1);
    }, [selectedLine, searchQuery]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
            <div className="flex flex-col md:flex-row gap-4 mb-10">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#31470b]/30" />
                    <input
                        type="text"
                        placeholder="Buscar por nombre..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-stone-200 bg-white focus:border-[#F1849A] focus:ring-2 focus:ring-[#F1849A]/10 focus:outline-none text-sm text-[#31470b] placeholder:text-[#31470b]/30 transition-all duration-200 shadow-sm"
                    />
                </div>

                {!hideFilters && (
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={() => setSelectedLine(null)}
                            className={`px-5 py-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                !selectedLine
                                    ? 'bg-[#31470b] text-white shadow-sm'
                                    : 'bg-white text-[#31470b]/60 border border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                            }`}
                        >
                            Todas
                        </button>
                        {DIETARY_LINES.map(line => {
                            const style = LINE_STYLES[line];
                            const Icon = style?.icon;
                            return (
                                <button
                                    key={line}
                                    onClick={() => setSelectedLine(selectedLine === line ? null : line)}
                                    className={`px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                                        selectedLine === line
                                            ? 'bg-[#31470b] text-white shadow-sm'
                                            : 'bg-white text-[#31470b]/60 border border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                                    }`}
                                >
                                    {Icon && <Icon size={14} strokeWidth={2} />}
                                    {line}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between mb-8">
                <p className="text-sm text-[#31470b]/40 font-medium">
                    {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'} encontrado{filtered.length === 1 ? '' : 's'}
                </p>
            </div>

            <div key={key} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {filtered.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-24">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-stone-100 flex items-center justify-center">
                        <ShoppingBag size={32} className="text-[#31470b]/20" strokeWidth={1.5} />
                    </div>
                    <p className="text-xl font-semibold text-[#31470b]/40 mb-2">No encontramos productos</p>
                    <p className="text-sm text-[#31470b]/30">Intenta con otros filtros o términos de búsqueda</p>
                </div>
            )}
        </div>
    );
}
