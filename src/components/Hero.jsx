import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { heroSlides } from '../constants'
import { handleNavClick } from '../utils/scroll'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        loop={true}
        className="w-full h-screen"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full flex items-center justify-center bg-center bg-cover"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <div className="absolute inset-0 bg-black/50" />
              <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto animate-fade-in">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slide-up">
                  {slide.title}
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl text-secondary mb-6 animate-slide-up-delay">
                  {slide.subtitle}
                </p>
                <p className="text-base sm:text-lg md:text-xl text-secondary/90 mb-8 max-w-2xl mx-auto animate-slide-up-delay-2">
                  {slide.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay">
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 no-underline shadow-lg"
                  >
                    Contact Us
                  </a>
                  <a
                    href="#about"
                    onClick={(e) => handleNavClick(e, '#about')}
                    className="bg-white/10 hover:bg-white/20 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 no-underline backdrop-blur-sm"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.2s both;
        }
        
        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s both;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.6s both;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in,
          .animate-slide-up,
          .animate-slide-up-delay,
          .animate-slide-up-delay-2,
          .animate-fade-in-delay {
            animation: none;
          }
        }
        
        .swiper-pagination-bullet {
          background-color: var(--color-secondary);
          opacity: 0.5;
        }
        
        .swiper-pagination-bullet-active {
          background-color: var(--color-accent);
          opacity: 1;
        }
        
        .swiper-button-next,
        .swiper-button-prev {
          color: var(--color-secondary);
        }
        
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          color: var(--color-accent);
        }
      `}</style>
    </section>
  )
}

export default Hero

