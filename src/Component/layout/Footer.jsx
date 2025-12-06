import React from "react";
import {
  FaArrowRight,
  FaFacebookF,
  FaGooglePlusG,
  FaLocationDot,
  FaPhoneVolume,
} from "react-icons/fa6";
import {GrInstagram} from "react-icons/gr";
import {IoLogoTwitter} from "react-icons/io";
import {MdEmail} from "react-icons/md";
import {Link} from "react-router";

const Footer = () => {
  return (
    <footer className="container pt-18.5  bg-background px-15 ">
      <div className="flex justify-between flex-wrap">
        <div className="flex flex-col gap-5 pt-5 md:pt-0">
          <h2 className="font-medium text-2xl text-primary">TMART</h2>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p>
              <FaLocationDot />
            </p>
            <p className="font-normal">194 Main Rd T, FS Rayed</p>
          </div>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p>
              <MdEmail />
            </p>
            <p className="font-normal">info@example.com</p>
          </div>
          <div className="flex gap-4 text-base/tight text-secondary">
            <p>
              <FaPhoneVolume />
            </p>
            <p className="font-normal">+012 345 678 102</p>
          </div>
          <ul className="flex gap-3 text-secondary">
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
              <Link>
                <IoLogoTwitter />
              </Link>
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
              <Link>
                <GrInstagram />
              </Link>
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
              <Link>
                <FaFacebookF />
              </Link>
            </li>
            <li className="border-2 p-3 rounded-4xl text-[#c1c1c1] text-xl cursor-pointer">
              <Link>
                <FaGooglePlusG />
              </Link>
            </li>
          </ul>
        </div>
        <div className="pb-16 pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Categories</h3>
          <ul className="flex flex-col gap-2.5 pt-7.5">
            <li className="font-normal text-base text-secondary">
              <Link>Men</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Women</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Accessories</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Shoes</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Dress</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Denim</Link>
            </li>
          </ul>
        </div>
        <div className="pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Infomation</h3>
          <ul className="flex flex-col gap-2.5 pt-7.5">
            <li className="font-normal text-base text-secondary">
              <Link>About Us</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Contact Us</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Terms & Conditions</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Returns & Exchanges</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Shipping & Delivery</Link>
            </li>
            <li className="font-normal text-base text-secondary">
              <Link>Privacy Policy</Link>
            </li>
          </ul>
        </div>
        <div className="pt-5 md:pt-0">
          <h3 className="text-xl text-[#444444] font-medium">Newsletter</h3>
          <p className="font-normal text-base text-primary pt-7.5 md:max-w-[415px]">
            Subscribe to our newsletter and get 10% off your first purchase .
          </p>
          <div className="relative pt-3.5">
            <input
              className="border-2 py-3 pl-5 mb-7 border-[#D9D9D9] focus:outline-none md:w-[350px]"
              type="email"
              placeholder="Email Address"
            />
            <button
              className="border-2 px-6 absolute top-0 py-4 border-[#D9D9D9] text-secondary cursor-pointer mt-3.5"
              type="submit">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-between  border-t-2 border-[#D9D9D9]">
        <p className="font-normal py-6 text-sm text-secondary">
          © 2025 Tmart All Right Reserved.
        </p>
        <ul className="flex gap-7 flex-wrap py-6 font-normal text-[13px] text-secondary">
          <li>
            <Link>Home</Link>
          </li>
          <li>
            <Link>Product</Link>
          </li>
          <li>
            <Link>Contact Us</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
