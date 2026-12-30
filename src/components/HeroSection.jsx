import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      tag: 'New Arrivals',
      title: 'Elevate Your',
      highlight: 'Daily Rituals',
      subtitle: 'Discover premium lifestyle and wellness essentials designed to bring balance and beauty into your everyday life.',
      cta: 'Shop Collection',
      image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000&auto=format&fit=crop',
    },
    {
      id: 2,
      tag: 'Best Sellers',
      title: 'Curated For',
      highlight: 'Your Glow',
      subtitle: 'Experience our meticulously selected range of premium products from top global brands.',
      cta: 'Shop Bestsellers',
      image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2000&auto=format&fit=crop',
    },
    {
      id: 3,
      tag: 'Trending Now',
      title: 'Nourish Body',
      highlight: '& Soul',
      subtitle: 'Premium wellness and personal care products crafted for your daily self-care journey.',
      cta: 'Shop Wellness',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000&auto=format&fit=crop',
    },
  ];

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [handleNext]);



  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background Images with smooth fade transition */}
      {slides.map((s, idx) => (
        <div
          key={`bg-${s.id}`}
          className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          {/* Subtle zoom animation for active background */}
          <div className={`w-full h-full transform transition-transform duration-[10000ms] ease-linear ${idx === currentSlide ? 'scale-105' : 'scale-100'}`}>
            <img
              src={s.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          {/* Dark overlay to ensure text readability against nature backgrounds */}
          <div className="absolute inset-0 bg-black/40 z-0" />
        </div>
      ))}
      
      {/* Main Centered Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Tag */}
          <div key={`tag-${currentSlide}`} className="inline-flex items-center gap-2 mb-6 animate-fadeInUp">
            <span className="text-sm md:text-base uppercase tracking-[0.3em] font-semibold text-white/90 drop-shadow-md">
              {slide.tag}
            </span>
          </div>

          {/* Headline */}
          <h1 key={`title-${currentSlide}`} className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-6 text-white drop-shadow-xl animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            {slide.title}
            <br />
            <span className="italic font-medium text-white/90">
              {slide.highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p key={`sub-${currentSlide}`} className="text-white/80 text-xl md:text-2xl leading-relaxed mb-10 max-w-2xl font-light drop-shadow-md animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            {slide.subtitle}
          </p>

          {/* Call to Action Button */}
          <div key={`btn-${currentSlide}`} className="animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/products"
              className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-gray-900 rounded-none overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg uppercase tracking-widest text-sm font-bold"
            >
              <span className="relative z-10 transition-colors group-hover:text-primary-700">{slide.cta}</span>
              <div className="absolute inset-0 bg-primary-50 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-0" />
            </Link>
          </div>
        </div>
      </div>

      {/* Slider Controls (Bottom Center) */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex flex-col items-center gap-6">
        {/* Navigation Dots */}
        <div className="flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full shadow-sm ${
                idx === currentSlide ? 'w-12 h-1 bg-white' : 'w-4 h-1 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
        
        {/* Prev/Next Arrows */}
        <div className="flex gap-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 border border-white/40 text-white flex items-center justify-center hover:bg-white/10 hover:border-white transition-all rounded-full backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 border border-white/40 text-white flex items-center justify-center hover:bg-white/10 hover:border-white transition-all rounded-full backdrop-blur-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Required for button shimmer animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
      `}} />
    </section>
  );
};

export default HeroSection;
