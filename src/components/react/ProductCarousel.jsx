import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

const formatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const LINE_STYLES = {
  'Vegana': 'bg-emerald-100 text-emerald-800',
  'Gluten Free': 'bg-amber-100 text-amber-800',
  'Stevia': 'bg-rose-100 text-rose-700',
  'Integral': 'bg-[#F9D0D7] text-[#343E2C]',
};

function CarouselCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [type, setType] = useState('especial');
  const [selectedLines, setSelectedLines] = useState(() => {
    const nonIntegral = product.lines.filter((l) => l !== 'Integral');
    return nonIntegral.length > 0 ? [nonIntegral[0]] : [];
  });
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const popoverRef = useRef(null);

  const isIntegral = type === 'integral' && product.lines.includes('Integral');
  const pricing = isIntegral ? product.pricing.integral : product.pricing.standard;
  const sizes = pricing.sizes;
  const nonIntegralLines = product.lines.filter((l) => l !== 'Integral');

  useEffect(() => {
    if (sizes.length > 0 && !sizes.find((s) => s.name === selectedSize)) {
      setSelectedSize(sizes[0].name);
    }
  }, [type, sizes, selectedSize]);

  const activeSize = sizes.find((s) => s.name === selectedSize) || sizes[0];
  let finalPrice = activeSize ? activeSize.price : 0;
  if (!isIntegral && selectedLines.length > 1) {
    finalPrice += (selectedLines.length - 1) * 10000;
  }

  const toggleLine = (line) => {
    if (selectedLines.includes(line)) {
      if (selectedLines.length > 1) {
        setSelectedLines(selectedLines.filter((l) => l !== line));
      }
    } else {
      setSelectedLines([...selectedLines, line]);
    }
  };

  useEffect(() => {
    if (!popoverOpen) return;
    const handleClick = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [popoverOpen]);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: finalPrice,
      qty,
      size: selectedSize,
      line: isIntegral ? 'Integral' : selectedLines.join(' + '),
    });
    setPopoverOpen(false);
  };

  const badgeLines = nonIntegralLines.slice(0, 3);

  return (
    <div className="bg-stone-100 rounded-xl overflow-visible">
      <div className="relative">
        <a
          href={`/producto/${product.id}`}
          className="block relative aspect-square overflow-hidden rounded-xl group"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#343E2C]/0 group-hover:bg-[#343E2C]/30 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#343E2C]/70 px-4 py-2 rounded-full">
              Ver producto
            </span>
          </div>
          <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
            {badgeLines.map((l) => (
              <span
                key={l}
                className={`${LINE_STYLES[l] || 'bg-white/90 backdrop-blur text-[#343E2C]'} text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold`}
              >
                {l}
              </span>
            ))}
          </div>
        </a>
        <button
          onClick={(e) => {
            e.preventDefault();
            setPopoverOpen(!popoverOpen);
          }}
          className="absolute bottom-3 right-3 z-20 w-8 h-8 bg-[#F1849A] hover:bg-[#e07389] text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
          aria-label="Agregar al carrito"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-[#F1849A] mb-1 font-semibold tracking-wider uppercase">
          {product.category}
        </p>
        <h3 className="font-medium text-[#343E2C] mb-1 truncate">
          {product.name}
        </h3>
        <p className="text-[#343E2C]/60 text-sm">
          Desde {formatter.format(product.pricing.standard.sizes[0]?.price || 0)}
        </p>
      </div>
      {popoverOpen && (
        <div
          ref={popoverRef}
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-white border border-stone-200 rounded-xl shadow-2xl p-4"
        >
          <div className="mb-4">
            <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">
              Tipo de Preparación
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setType('especial')}
                className={`flex-1 py-2 text-xs font-medium rounded-lg border transition ${
                  !isIntegral
                    ? 'bg-[#343E2C] text-white border-[#343E2C]'
                    : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-400'
                }`}
              >
                Especial
              </button>
              {product.lines.includes('Integral') && (
                <button
                  onClick={() => setType('integral')}
                  className={`flex-1 py-2 text-xs font-medium rounded-lg border transition ${
                    isIntegral
                      ? 'bg-[#343E2C] text-white border-[#343E2C]'
                      : 'border-stone-200 text-[#343E2C]/70 hover:border-stone-400'
                  }`}
                >
                  Integral
                </button>
              )}
            </div>
          </div>

          {!isIntegral && nonIntegralLines.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">
                Líneas (+$10.000 c/u extra)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {nonIntegralLines.map((line) => (
                  <button
                    key={line}
                    onClick={() => toggleLine(line)}
                    className={`px-3 py-1.5 text-[10px] rounded-full transition border ${
                      selectedLines.includes(line)
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-transparent text-[#343E2C]/70 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {line}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-4">
            <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">
              Tamaño
            </p>
            <div className="flex gap-2">
              {sizes.map((size) => (
                <button
                  key={size.name}
                  onClick={() => setSelectedSize(size.name)}
                  className={`flex-1 py-2 text-xs rounded-lg border transition ${
                    selectedSize === size.name
                      ? 'bg-stone-800 text-white border-stone-800'
                      : 'bg-transparent text-[#343E2C]/70 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-xs font-semibold text-[#343E2C] mb-2 uppercase tracking-wider">
              Cantidad
            </p>
            <div className="flex items-center border border-stone-200 rounded-lg w-fit">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-9 h-9 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-100 transition rounded-l-lg"
              >
                -
              </button>
              <span className="w-10 text-center text-sm font-medium">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-9 h-9 flex items-center justify-center text-[#343E2C]/70 hover:bg-stone-100 transition rounded-r-lg"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#343E2C]">
              {formatter.format(finalPrice)}
            </span>
            <button
              onClick={handleAddToCart}
              className="bg-[#F1849A] hover:bg-[#e07389] text-white text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wider transition-colors"
            >
              Agregar al carrito
            </button>
          </div>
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
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const itemsPerView = isMobile ? 1 : 4;
  const totalSlides = Math.max(1, Math.ceil(allProducts.length / itemsPerView));

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    intervalRef.current = setInterval(nextSlide, 3000);
    return () => clearInterval(intervalRef.current);
  }, [nextSlide, isPaused, totalSlides]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [isMobile]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const translateX = -(currentIndex * 100);

  const slides = Array.from({ length: totalSlides }).map((_, slideIdx) =>
    Array.from({ length: itemsPerView }).map(
      (_, j) => allProducts[(slideIdx * itemsPerView + j) % allProducts.length]
    )
  );

  return (
    <div
      className="relative overflow-visible"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-x-hidden overflow-y-visible rounded-xl">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `translateX(${translateX}%)` }}
        >
          {slides.map((slideProducts, slideIdx) => (
            <div
              key={slideIdx}
              className="flex-shrink-0 w-full grid gap-6"
              style={{
                gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
              }}
            >
              {slideProducts.map((product, j) => (
                <CarouselCard
                  key={`${slideIdx}-${j}-${product.id}`}
                  product={product}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {totalSlides > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full flex items-center justify-center text-stone-600 hover:text-[#F1849A] shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Anterior"
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full flex items-center justify-center text-stone-600 hover:text-[#F1849A] shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Siguiente"
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </>
      )}

      {totalSlides > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'w-8 bg-[#F1849A]'
                  : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Ir a diapositiva ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
