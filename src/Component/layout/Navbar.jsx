import React, { useState } from 'react'
import { Link } from 'react-router'
import { IoIosSearch } from "react-icons/io";
import { SlUser } from "react-icons/sl";
import { TfiShoppingCart } from "react-icons/tfi";
import { VscThreeBars } from "react-icons/vsc";
const Navbar = () => {
    const [show, setShow] = useState(false);
    console.log(show);
    
  return (
    <nav className="py-14 relative">
        <div className="container flex justify-between px-4 md:px-2 ">
            <Link className="font-bold text-primary  md: text-3xl/snug ">TMART</Link>
            {/* Desktop navbar */}
            <div className="hidden md:block">
                <ul className="md:pt-0.5 flex gap-8 font-medium text-secondary md:text-sm/loose mt-1 lg:text-base/loose ">
                    <li>
                        <Link to="/" >Home</Link>
                    </li>
                    <li>
                        <Link>portfolio</Link>
                    </li>
                    <li>
                        <Link>Blog</Link>
                    </li>
                    <li>
                        <Link to="/shop">Shop</Link>
                    </li>
                    <li>
                        <Link>pages</Link>
                    </li>
                    <li>
                        <Link>contact</Link>
                    </li>
                </ul>
            </div>
            {/* Mobile navbar */}
            <div className={`z-50 md:hidden fixed ${show ? "translate-x-0" : "translate-x-full"} transition top-36 right-0 h-screen w-35 text-center `}>
                <ul className="flex flex-col gap-10 font-medium text-secondary text-base/loose mt-0.5 bg-white transition ">
                    <li>
                        <Link>Home</Link>
                    </li>
                    <li>
                        <Link>portfolio</Link>
                    </li>
                    <li>
                        <Link>Blog</Link>
                    </li>
                    <li>
                        <Link>Shop</Link>
                    </li>
                    <li>
                        <Link>pages</Link>
                    </li>
                    <li className="pb-4">
                        <Link>contact</Link>
                    </li>
                </ul>
            </div>
            <div  className="md:pr-3 flex gap-7.5 text-secondary items-center ">
                <Link>
                    <IoIosSearch/>
                </Link>
                <Link>
                    <SlUser />
                </Link>
                <Link>
                    <TfiShoppingCart/>
                </Link>
                
            </div>
            <button onClick={() => setShow(!show)} className="md:hidden cursor-pointer text-xl sm:pr-8 ">
                <VscThreeBars/>
            </button>
        </div>
    </nav>
  )
}

export default Navbar