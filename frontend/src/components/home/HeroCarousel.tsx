import { useEffect, useState } from 'react';

const slides = [
  {
    id: 1,
    subtitle: 'Modern Shopping Experience',
    title: 'Discover premium products for everyday living.',
    description:
      'Explore curated collections across electronics, fashion, accessories, home, and more.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80',
    buttonText: 'Shop Collection',
  },
  {
    id: 2,
    subtitle: 'Trending Deals',
    title: 'Upgrade your lifestyle with top-rated essentials.',
    description:
      'Browse stylish, practical, and modern picks designed for comfort and convenience.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
    buttonText: 'Explore Now',
  },
  {
    id: 3,
    subtitle: 'New Arrivals',
    title: 'Fresh styles and smart tech, all in one place.',
    description:
      'From wearables to home essentials, discover products that fit your routine beautifully.',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
    buttonText: 'Browse Products',
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  const currentSlide = slides[activeIndex];

  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white">
      <div className="absolute inset-0">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="h-full w-full object-cover opacity-40 transition duration-700"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30" />

      <div className="relative px-6 py-14 sm:px-10 sm:py-20">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-300">
          {currentSlide.subtitle}
        </p>

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          {currentSlide.title}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
          {currentSlide.description}
        </p>

        <button
          type="button"
          className="mt-8 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          {currentSlide.buttonText}
        </button>

        <div className="mt-8 flex items-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                activeIndex === index ? 'w-8 bg-white' : 'w-2.5 bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}