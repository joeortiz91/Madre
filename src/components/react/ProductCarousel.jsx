import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

const formatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const LINE_STYLES = {
  Vegana: 'bg-emerald-100 text-emerald-800',
  'Gluten Free': 'bg-amber-100 text-amber-800',
  Stevia: 'bg-rose-100 text-rose-700',
  Integral: 'bg-[#F9D0D7] text-[#343E2C]',
};

function CarouselCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [isIntegral, setIsIntegral] = useState(false);
  const [selectedLines, setSelectedLines] = useState(() => {
    const lines = product.lines.filter((l) => l !== 'Integral');
    return lines.length > 0 ? [lines[0]] : [];
  });
  const pricing = isIntegral ? product.pricing.integral : product.pricing.standard;
  const sizes = pricing.sizes;
  const [selectedSize, setSelectedSize] = useState(sizes[0]?.name || '');
  const activeSize = sizes.find((s) => s.name === selectedSize) || sizes[0];
  const dietaryLines = product.lines.filter((l) => l !== 'Integral');
  const lineExtra = !isIntegral ? Math.max(0, (selectedLines.length - 1) * 10000) : 0;
  const finalPrice = (activeSize?.price || 0) + lineExtra;
  const popoverRef = useRef(null);

  useEffect(() => {
    setSelectedSize(sizes[0]?.name || '');
  }, [isIntegral, sizes]);

  useEffect(() => {
    function handleClick(e) {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setIsPopoverOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: finalPrice,
      qty,
      size: selectedSize,
      line: isIntegral ? 'Integral' : selectedLines.join(' + '),
    });
    setIsPopoverOpen(false);
  };

  return (
    <div className="group relative">
      <a href={`/producto/${product.id}`} className="block cursor-pointer">
        <div className="relative overflow-hidden rounded-xl bg-stone-100 aspect-square mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[#343E2C]/0 group-hover:bg-[#343E2C]/20 transition-colors duration-500"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="bg-white/90 backdrop-blur text-[#343E2C] px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              Ver producto
            </span>
          </div>
          <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
            {product.lines.filter((l) => l !== 'Integral').slice(0, 3).map((l) => (
              <span key={l} className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold ${LINE_STYLES[l] || 'bg-stone-200/90 text-[#343E2C]'}`}>
                {l}
              </span>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#F1849A] mb-1 font-semibold tracking-wider uppercase">{product.category}</p>
        <h3 className="font-display text-base font-semibold text-[#343E2C] mb-1 truncate">{product.name}</h3>
        <p className="text-[#343E2C]/60 text-sm">Desde {formatter.format(product.pricing.standard.sizes[0]?.price || 0)}</p>
      </a>

      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsPopoverOpen(!isPopoverOpen); }}
        className="absolute bottom-16 right-2 z-10 w-9 h-9 bg-[#F1849A] hover:bg-[#e07389] text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
        aria-label="Agregar al carrito"
      >
        <Plus size={20} strokeWidth={2.5} />
      </button>

      {isPopoverOpen && (
        <div
          ref={popoverRef}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-0 right-0 z-20 w-60 bg-white rounded-xl shadow-2xl border border-stone-200 p-4 animate-fade-up"
        >
          <p className="text-sm font-semibold text-[#343E2C] mb-3 truncate">{product.name}</p>

          <div className="mb-3">
            <p className="text-[10px] uppercase tracking-wider text-[#343E2C]/60 mb-1.5">Tipo</p>
            <div className="flex gap-1">
              <button onClick={() => setIsIntegral(false)} className={`flex-1 py-1.5 text-xs rounded-lg font-medium transition ${!isIntegral ? 'bg-[#343E2C] text-white' : 'bg-stone-100 text-[#343E2C]/70'}`}>Especial</button>
              <button onClick={() => setIsIntegral(true)} className={`flex-1 py-1.5 text-xs rounded-lg font-medium transition ${isIntegral ? 'bg-[#343E2C] text-white' : 'bg-stone-100 text-[#343E2C]/70'}`}>Integral</button>
            </div>
          </div>

          {!isIntegral && (
            <div className="mb-3">
              <p className="text-[10px] uppercase tracking-wider text-[#343E2C]/60 mb-1.5">Líneas (+$10.000 c/u)</p>
              <div className="flex flex-wrap gap-1">
                {dietaryLines.map((line) => (
                  <button
                    key={line}
                    onClick={() => setSelectedLines((prev) => (prev.includes(line) ? (prev.length > 1 ? prev.filter((l) => l !== line) : prev) : [...prev, line]))}
                    className={`px-2.5 py-1 text-xs rounded-full border transition ${selectedLines.includes(line) ? 'bg-[#343E2C] text-white border-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-400'}`}
                  >
                    {line}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-3">
            <p className="text-[10px] uppercase tracking-wider text-[#343E2C]/60 mb-1.5">Tamaño</p>
            <div className="flex flex-wrap gap-1">
              {sizes.map((s) => (
                <button key={s.name} onClick={() => setSelectedSize(s.name)} className={`px-2.5 py-1 text-xs rounded-lg border transition ${selectedSize === s.name ? 'border-[#F1849A] bg-[#F9D0D7]/30 text-[#343E2C]' : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-400'}`}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-[#343E2C]">{formatter.format(finalPrice)}</span>
            <div className="flex items-center border border-stone-200 rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-7 h-7 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-100 text-sm">-</button>
              <span className="w-7 text-center text-sm font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-7 h-7 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-100 text-sm">+</button>
            </div>
          </div>

          <button onClick={handleAdd} className="w-full bg-[#F1849A] hover:bg-[#e07389] text-white py-2 rounded-lg text-sm font-semibold tracking-wide transition">
            Agregar al carrito
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductCarousel({ allProducts }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const itemsPerView = isMobile ? 1 : 4;
  const totalSlides = Math.max(1, Math.ceil(allProducts.length / itemsPerView));

  const slides = Array.from({ length: totalSlides }).map((_, slideIdx) =>
    Array.from({ length: itemsPerView }).map(
      (_, j) => allProducts[(slideIdx * itemsPerView + j) % allProducts.length]
    )
  );

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    intervalRef.current = setInterval(nextSlide, 3000);
    return () => clearInterval(intervalRef.current);
  }, [nextSlide, isPaused, totalSlides]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [isMobile]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slideProducts, slideIdx) => (
            <div
              key={slideIdx}
              className="flex-shrink-0 w-full grid gap-6"
              style={{ gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))` }}
            >
              {slideProducts.map((product, j) => (
                <CarouselCard key={`${slideIdx}-${j}-${product.id}`} product={product} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {totalSlides > 1 && (
        <>
          <button onClick={() => setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full flex items-center justify-center text-[#343E2C]/60 hover:text-[#F1849A] shadow-lg hover:shadow-xl transition-all duration-300 z-10" aria-label="Anterior">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
          </button>
          <button onClick={nextSlide} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full flex items-center justify-center text-[#343E2C]/60 hover:text-[#F1849A] shadow-lg hover:shadow-xl transition-all duration-300 z-10" aria-label="Siguiente">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>
          </button>
        </>
      )}

      {totalSlides > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button key={i} onClick={() => setCurrentIndex(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-8 bg-[#F1849A]' : 'w-1.5 bg-stone-300 hover:bg-stone-400'}`} aria-label={`Ir a diapositiva ${i + 1}`}/>
          ))}
        </div>
      )}
    </div>
  );
}
