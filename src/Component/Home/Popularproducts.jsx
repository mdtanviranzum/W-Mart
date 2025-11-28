import React from 'react'

const Popularproducts = () => {
  return (
    <section id="product">
        <div className="container bg-background mt-24">
            <div className="pt-25 pb-7.5 text-center font-normal text-primary text-xl sm:text-2xl md:text-3xl">
                Popular Products
            </div>
            <p className="m-auto font-normal text-secondary pb-18.5 text-center text-sm max-w-[310px] sm:max-w-[450px]  md:max-w-[600px] md:text-base lg:max-w-[750px] ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod temp incididunt ut labore et
                dolore magna aliqua.
            </p>
            <div className="flex justify-between text-lg text-secondary pb-16 flex-col gap-7 md:flex-row">
                <ul className="flex flex-wrap gap-7 pl-16 font-medium md:flex-row ">
                    <li>
                        <button>
                            All
                        </button>
                    </li>
                    <li>
                        <button>
                            Furnitures
                        </button>
                    </li>
                    <li>
                        <button>
                            Bags
                        </button>
                    </li>
                    <li>
                        <button>
                            Decoration
                        </button>
                    </li>
                    <li>
                        <button>
                            Accessories
                        </button>
                    </li>
                </ul>
                <button className="pr-15 bg-white w-15 px-3 py-1 border-2 m-auto text-center rounded-xl md:m-0 md:mr-15 cursor-pointer">FILTER</button>
            </div>
                <div className="pl-15 flex gap-7.5 flex-wrap pr-15 pb-5 lg:grid-cols-3">
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_1.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_2.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_3.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_4.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_5.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_6.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_7.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_8.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_9.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                    <div className="bg-white max-w-[259px] max-h-[350px] relative cursor-pointer">
                        <img src="/product_10.png" alt="" />
                        <div className="absolute bottom-4 left-17.5 text-center">
                            <p className="font-medium text-sm text-[#444444]">Simple Black Clock</p>
                            <p className="font-normal text-[#9c9b9b]">$16.00</p>
                        </div>
                    </div>
                </div>
        </div>
    </section>
  )
}

export default Popularproducts