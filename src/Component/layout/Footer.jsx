import React from 'react'
import { FaArrowRight, FaFacebookF, FaGooglePlusG, FaLocationDot, FaPhoneVolume } from 'react-icons/fa6'
import { GrInstagram } from 'react-icons/gr'
import { IoLogoTwitter } from 'react-icons/io'
import { MdEmail } from 'react-icons/md'
import { Link } from "react-router";



const Footer = () => {
  return (
      <footer className="container pt-18.5  bg-background px-15 flex justify-between flex-wrap">
        <div className="flex flex-col gap-5 pt-5 md:pt-0">
          <h2 className="font-medium text-2xl text-primary">
            TMART
          </h2>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p><FaLocationDot /></p>
            <p className="font-normal">194 Main Rd T, FS Rayed</p>
          </div>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p><MdEmail /></p>
            <p className="font-normal">info@example.com</p>
          </div>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p><FaPhoneVolume /></p>
            <p className="font-normal">+012 345 678 102</p>
          </div>
          <ul className="flex gap-3 text-secondary">
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
              <Link><IoLogoTwitter /></Link>
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
            <GrInstagram />
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
            <FaFacebookF />
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
            <FaGooglePlusG />
            </li>
          </ul>
        </div>
        <div className="pb-16 pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Categories</h3>
          <ul className="flex flex-col gap-2.5 pt-7.5">
            <li className="font-normal text-base text-secondary">
              Men
            </li>
            <li className="font-normal text-base text-secondary">
              Women
            </li>
            <li className="font-normal text-base text-secondary">
              Accessories
            </li>
            <li className="font-normal text-base text-secondary">
              Shoes
            </li>
            <li className="font-normal text-base text-secondary">
              Dress
            </li>
            <li className="font-normal text-base text-secondary">
              Denim
            </li>
          </ul>
        </div>
        <div className="pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Infomation</h3>
          <ul className="flex flex-col gap-2.5 pt-7.5">
            <li className="font-normal text-base text-secondary">
              About Us
            </li>
            <li className="font-normal text-base text-secondary">
              Contact Us
            </li>
            <li className="font-normal text-base text-secondary">
              Terms & Conditions
            </li>
            <li className="font-normal text-base text-secondary">
              Returns & Exchanges
            </li>
            <li className="font-normal text-base text-secondary">
              Shipping & Delivery
            </li>
            <li className="font-normal text-base text-secondary">
              Privacy Policy
            </li>
          </ul>
        </div>
        <div className="pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Newsletter</h3>
          <p className="font-normal text-base text-primary pt-7.5 md:max-w-[415px]">
            Subscribe to our newsletter and get 10% off your first
            purchase .
          </p>
          <div className="relative pt-3.5">
            <input className="border-2 py-3 pl-5 mb-7 border-[#D9D9D9] focus:outline-none md:w-[350px]" type="email" placeholder="Email Address" />
            <button className="border-2 px-6 absolute top-0 py-4 border-[#D9D9D9] text-secondary cursor-pointer mt-3.5" type="submit"><FaArrowRight /></button>
          </div>
        </div>
      </footer>
  )
}

export default Footer