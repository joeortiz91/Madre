import React, { useState, useEffect, useCallback, useRef } from 'react';

const formatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export default function ProductCarousel({ allProducts }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Select products: 5 from each category for desktop (10 total), 2 from each for mobile (4 total)
  const carouselProducts = React.useMemo(() => {
    const cat1 = allProducts.filter((p) => p.category === 'Por mi Madre');
    const cat2 = allProducts.filter((p) => p.category === 'Amor de Madre');

    if (isMobile) {
      return [...cat1.slice(0, 2), ...cat2.slice(0, 2)];
    }
    return [...cat1.slice(0, 5), ...cat2.slice(0, 5)];
  }, [allProducts, isMobile]);

  // Items visible per slide
  const itemsPerView = isMobile ? 1 : 4;
  const totalSlides = Math.ceil(carouselProducts.length / itemsPerView);

  // Auto-advance every 5 seconds
  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(nextSlide, 5000);
    return () => clearInterval(intervalRef.current);
  }, [nextSlide, isPaused]);

  // Reset index when switching between mobile/desktop
  useEffect(() => {
    setCurrentIndex(0);
  }, [isMobile]);

  const goToSlide = (index) => {
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  // Get products for current view (sliding window)
  const translateX = -(currentIndex * 100);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Track */}
      <div className="overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `translateX(${translateX}%)` }}
        >
          {/* Render all products in groups */}
          {Array.from({ length: totalSlides }).map((_, slideIdx) => {
            const slideProducts = carouselProducts.slice(
              slideIdx * itemsPerView,
              slideIdx * itemsPerView + itemsPerView
            );
            return (
              <div
                key={slideIdx}
                className="flex-shrink-0 w-full grid gap-6"
                style={{
                  gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
                }}
              >
                {slideProducts.map((product) => (
                  <a
                    key={product.id}
                    href={`/producto/${product.id}`}
                    className="group block cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                        {product.lines.slice(0, 2).map((l, i) => (
                          <span
                            key={i}
                            className="bg-white/90 backdrop-blur text-stone-800 text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-amber-700 mb-1 font-semibold tracking-wider uppercase">
                      {product.category}
                    </p>
                    <h3 className="font-medium text-stone-800 mb-2 truncate">
                      {product.name}
                    </h3>
                    <p className="text-stone-500 text-sm">
                      Desde {formatter.format(product.pricing.standard.sizes[1].price)}
                    </p>
                  </a>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows */}
      {totalSlides > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm border border-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:text-amber-700 hover:border-amber-700/50 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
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
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-5 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm border border-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:text-amber-700 hover:border-amber-700/50 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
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

      {/* Dots + Progress */}
      {totalSlides > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`relative h-2 rounded-full transition-all duration-500 overflow-hidden ${
                i === currentIndex
                  ? 'w-8 bg-amber-700'
                  : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Ir a diapositiva ${i + 1}`}
            >
              {i === currentIndex && !isPaused && (
                <span
                  className="absolute inset-0 bg-amber-900/40 rounded-full origin-left"
                  style={{
                    animation: 'carousel-progress 5s linear infinite',
                  }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Counter */}
      <div className="text-center mt-3">
        <span className="text-xs text-stone-400 font-medium tracking-wider">
          {currentIndex + 1} / {totalSlides}
        </span>
      </div>

      <style>{`
        @keyframes carousel-progress {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
