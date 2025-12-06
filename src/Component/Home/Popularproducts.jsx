import React from 'react'
import Productcard from '../UI/productcard'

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
                    <li><button>All</button></li>
                    <li><button>Furnitures</button></li>
                    <li><button>Bags</button></li>
                    <li><button>Decoration</button></li>
                    <li><button>Accessories</button></li>
                </ul>
                <button className="pr-15 bg-white w-15 px-3 py-1 border-2 m-auto text-center rounded-xl md:m-0 md:mr-15 cursor-pointer">FILTER</button>
            </div>
                <div className="pl-15 grid-cols-2 flex gap-7.5 flex-wrap pr-15 pb-5 sm:grid-cols-5">
                    <Productcard img="/product_1.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_2.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_3.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_4.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_5.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_6.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_7.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_8.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_9.png" name="Simple Black Clock" price="$16.00"/>
                    <Productcard img="/product_10.png" name="Simple Black Clock" price="$16.00"/>

                </div>
        </div>
    </section>
  )
}

export default Popularproducts