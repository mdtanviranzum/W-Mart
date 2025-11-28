import React from 'react'

const Shopbanner = () => {
  return (
    <section>
      <div className="container relative">
        <img src="/secend_backround.png" alt="shop_Banner" />
        <div className="absolute top-1/8 md:top-1/3 left-2/5 ">
            <h2 className="font-normal text-[#343434] hidden md:text-4xl md:block">Shop Page</h2>
            <div className="font-normal text-base text-[#343434] flex gap-2 pt-6">
                <p>Home</p>
                <p>/</p>
                <p>Shop Page</p>
            </div>
        </div>
      </div>
            <div className="container flex justify-between text-lg text-secondary pt-16 flex-col gap-7 md:flex-row">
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
    </section>
  )
}

export default Shopbanner
