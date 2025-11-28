import React from 'react'
import { TfiLayoutLineSolid } from "react-icons/tfi";

const Banner = () => {
  return (
    <>
      <section id="banner">
        <div className="container relative">
          <img className="" src="/Background.png" alt="Background" />
          <div className="absolute top-1/4 left-1/2 max-w-50 md:top-27 md:right-10 md:max-w-7xl lg:pt-10 xl:pt-20 2xl:pt-30">
            <p className="font-normal text-base text-T_1 sm:text-xl md:text-2xl lg:text-3xl">
              Awesome Product Collection
            </p>
            <p className="font-normal text-base text-primary sm:text-xl md:text-2xl lg:text-3xl">
              In 2022
            </p>
            <p className="flex items-center gap-3 font-Dosis font-medium text-xs md:text-sm lg:text-base">SHOP NOW <TfiLayoutLineSolid /></p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Banner