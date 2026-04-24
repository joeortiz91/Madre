import React, { useState, useMemo } from 'react';

export default function ProductGrid({ products, initialCategory = "Todas", initialLine = "Todas", hideFilters = false }) {
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [selectedLine, setSelectedLine] = useState(initialLine);

    const categories = ["Todas", "Por mi Madre", "Amor de Madre"];
    const lines = ["Todas", "Vegana", "Gluten Free", "Stevia", "Integral"];

    const filtered = useMemo(() => {
        return products.filter(p => {
            const matchCategory = selectedCategory === "Todas" || p.category === selectedCategory;
            const matchLine = selectedLine === "Todas" || p.lines.includes(selectedLine);
            return matchCategory && matchLine;
        });
    }, [products, selectedCategory, selectedLine]);

    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            {!hideFilters && (
                <div className="flex flex-col md:flex-row gap-6 mb-12 items-start md:items-center justify-between">
                    <div className="flex flex-wrap gap-2 md:gap-3">
                        {categories.map(cat => (
                            <button 
                                key={cat} onClick={() => setSelectedCategory(cat)}
                                className={`px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors ${selectedCategory === cat ? 'bg-amber-700 text-white' : 'bg-gray-100 text-stone-600 hover:bg-gray-200'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
                        <span className="text-xs md:text-sm text-stone-500 font-medium mr-1 md:mr-2 w-full md:w-auto mb-1 md:mb-0">Filtrar por línea: </span>
                        {lines.map(line => (
                            <button 
                                key={line} onClick={() => setSelectedLine(line)}
                                className={`px-3 md:px-4 py-1.5 rounded-full text-xs transition-colors ${selectedLine === line ? 'bg-stone-800 text-white' : 'border border-gray-200 text-stone-600 hover:border-gray-400'}`}
                            >
                                {line}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filtered.map(product => (
                    <a href={`/producto/${product.id}`} key={product.id} className="group block cursor-pointer">
                        <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                            <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                                {product.lines.slice(0, 2).map((l) => (
                                    <span key={l} className="bg-white/90 backdrop-blur text-stone-800 text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold">
                                        {l}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <p className="text-xs text-amber-700 mb-1 font-semibold tracking-wider uppercase">{product.category}</p>
                        <h3 className="font-medium text-stone-800 mb-2 truncate">{product.name}</h3>
                        <p className="text-stone-500 text-sm">Desde {formatter.format(product.pricing.standard.sizes[1].price)}</p>
                    </a>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-stone-500 text-lg">No encontramos productos con esos filtros.</p>
                </div>
            )}
        </div>
    );
}
