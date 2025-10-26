import React from 'react'
import hero from "../../assets/home/hero/hero.webp"

const HomeHero = () => {
  return (
    <section
      className="relative w-full min-h-[80vh] flex items-center justify-center bg-cover bg-no-repeat bg-[0%_65%] "
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#393E464D]"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="font-secondary text-5xl md:text-7xl mb-4 tracking-wide">
          PALPASA CAFE
        </h1>
        <p className="font-primary text-lg md:text-xl mb-8 max-w-2xl mx-auto text-white/90">
          Authentic Nepalese and Western food served with love.
        </p>
       
      </div>
    </section>
  )
}

export default HomeHero
