// import { NavLink } from "react-router-dom"
// import Shelf from "../../common/Shelf";
// import { MdArrowRightAlt } from "react-icons/md";
// import H2 from "../../../ui/headers/H2"

// const Featuredpro = function(){

//     return (
//         <section className="my-20">
//             <div className="container">
//                 <div className="flex flex-col items-start gap-12">
//                     <div className=" w-full flex justify-between items-center">
//                     <H2 text='Featured Products'></H2>
//                     <NavLink to={'/product'}>
//                     <div className="flex items-center gap-2">
//                     <span className="text-orange1 fontmonts font-bold capitalize">view all</span>
//                     <MdArrowRightAlt className="text-orange1 text-3xl"/>
//                     </div>
//                     </NavLink>
//                     </div>
//                     <Shelf></Shelf>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Featuredpro


import { useState } from "react";
import SliderComponent from "react-slick";
import { NavLink } from "react-router-dom";

import { FaRegHeart, FaHeart, FaShoppingCart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import Img from "../../../ui/Img";
import Btn from "../../../ui/Btn";
import H2 from "../../../ui/headers/H2";
import dummyData from "../../../dummy/dummyData";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = SliderComponent.default || SliderComponent;

const FeaturedPro = function () {

    const [wishlist, setWishlist] = useState([]);
    const [compare, setCompare] = useState([]);

    function handleWishlist(id) {
        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    }

    function handleCompare(id) {
        setCompare((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    }

    function handleCart(item) {
        console.log("Added to cart:", item);
    }

    function NextArrow({ onClick }) {
        return (
            <button
                type="button"
                onClick={onClick}
                className="absolute top-1/2 right-0 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-black1/20 rounded-full text-black1 hover:bg-orange1 hover:text-white transition"
                aria-label="Next products"
            >
                <IoIosArrowForward className="text-xl" />
            </button>
        );
    }

    function PrevArrow({ onClick }) {
        return (
            <button
                type="button"
                onClick={onClick}
                className="absolute top-1/2 left-0 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-black1/20 rounded-full text-black1 hover:bg-orange1 hover:text-white transition"
                aria-label="Previous products"
            >
                <IoIosArrowBack className="text-xl" />
            </button>
        );
    }

    const settings = {
        dots: false,
        infinite: dummyData.products.length > 4,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <section className="py-20">
            <div className="container">

                {/* Section heading */}
                <div className="flex justify-between items-center mb-12">
                    <H2 text="Featured Products" />

                    <NavLink to="/products">
                        <Btn
                            text="View All"
                            className="!py-3 !px-7 !text-base"
                        />
                    </NavLink>
                </div>

                {/* Product carousel */}
                <div className="featured-slider">
                    <Slider {...settings}>
                        {dummyData.products.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="px-3">
                                <div className="group relative border border-black1/10 rounded-xl overflow-hidden">

                                    {/* Product image */}
                                    <div className="relative h-65 bg-grey1/10 overflow-hidden">
                                        <Img
                                            src={item.img}
                                            alt={item.pName}
                                            className="w-full h-full object-contain p-5 group-hover:scale-105 transition duration-500"
                                        />

                                        {/* Hover actions */}
                                        <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition duration-300">

                                            <button
                                                type="button"
                                                onClick={() => handleWishlist(item.id)}
                                                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white transition"
                                                aria-label="Add to wishlist"
                                            >
                                                {wishlist.includes(item.id)
                                                    ? <FaHeart className="text-red-500" />
                                                    : <FaRegHeart />
                                                }
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleCompare(item.id)}
                                                className={`w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white transition ${compare.includes(item.id) ? "text-orange1" : ""}`}
                                                aria-label="Compare product"
                                            >
                                                <IoGitCompareOutline />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleCart(item)}
                                                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white transition"
                                                aria-label="Add to cart"
                                            >
                                                <FaShoppingCart />
                                            </button>

                                        </div>
                                    </div>

                                    {/* Product information */}
                                    <div className="p-5 flex flex-col gap-3">

                                        <span className="text-grey1 text-sm font-monts capitalize">
                                            {item.pName}
                                        </span>

                                        <NavLink to={`/product/${item.id}`}>
                                            <h3 className="text-black1 text-base font-monts font-bold leading-6 line-clamp-2 hover:text-orange1 transition">
                                                {item.title}
                                            </h3>
                                        </NavLink>

                                        <div className="flex justify-between items-center">
                                            <span className="text-orange1 text-lg font-monts font-bold">
                                                ${Number(item.price).toFixed(2)}
                                            </span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

            </div>
        </section>
    );
};

export default FeaturedPro;
