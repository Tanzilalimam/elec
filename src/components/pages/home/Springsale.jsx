import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import SliderComponent from "react-slick";
import { FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { IoGitCompareOutline } from "react-icons/io5";
import Img from "../../../ui/Img";
import Btn from "../../../ui/Btn";
import dummyData from "../../../dummy/dummyData";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = SliderComponent.default || SliderComponent;

const SpringSale = function () {

    const sliderRef = useRef(null);

    // Countdown target
    const targetDate = new Date("2027-01-15T00:00:00").getTime();

    function calculateTime() {
        const difference = targetDate - Date.now();

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60)
        };
    }

    const [time, setTime] = useState(calculateTime);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(calculateTime());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const timeData = [
        { id: 1, label: "Days", value: time.days },
        { id: 2, label: "Hours", value: time.hours },
        { id: 3, label: "Minutes", value: time.minutes },
        { id: 4, label: "Seconds", value: time.seconds }
    ];

    const saleProducts = dummyData.products.map((item, index) => ({
        ...item,
        discount: index === 0 ? 20 : index === 1 ? 50 : index % 2 === 0 ? 20 : 50,
        available: index === 0 ? 20 : index === 1 ? 50 : index % 2 === 0 ? 20 : 50
    }));

    const settings = {
        dots: false,
        infinite: saleProducts.length > 2,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    
return (
    <section className="my-20 relative">
        <div className="container">

            <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-0 items-center">

                {/* Heading and Timer */}
                <div className="flex flex-col items-center gap-8">

                    <div className="text-center lg:text-left">
                        <h2 className="text-black1 text-3xl md:text-4xl font-monts font-bold capitalize">
                            Spring Sale
                        </h2>

                        <p className="text-grey1 font-monts mt-3">
                            Grab your favorite products before they're gone!
                        </p>

                        <NavLink to="/products" className="inline-block mt-6">
                            <Btn
                                text="Shop Now"
                                className="hover:bg-black1 transition duration-300"
                            />
                        </NavLink>
                    </div>

                    {/* Countdown Timer */}
                    <div className="flex gap-3 md:gap-5">
                        {timeData.map((item) => (
                            <div
                                key={item.id}
                                className="w-17 h-20 md:w-24 md:h-24 border border-orange1/30 rounded-xl flex flex-col justify-center items-center bg-white shadow-sm"
                            >
                                <span className="text-orange1 text-2xl md:text-4xl font-monts font-bold tabular-nums">
                                    {String(item.value).padStart(2, "0")}
                                </span>

                                <span className="text-orange1 text-xs md:text-sm font-monts font-semibold capitalize">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Slider Wrapper */}
                <div className="relative min-w-0">

                    {/* Right Arrow */}
                    <button
                        type="button"
                        onClick={() => sliderRef.current?.slickNext()}
                        className="w-12 h-12 rounded-full bg-black1/25 hover:bg-orange1 text-white flex justify-center items-center text-2xl cursor-pointer absolute top-1/2 right-0 -translate-y-1/2 z-50 transition"
                        aria-label="Show more sale products"
                    >
                        <IoIosArrowForward />
                    </button>

                    {/* Sale Products Slider */}
                    <Slider ref={sliderRef} {...settings}>
                        {saleProducts.map((item) => {
                            const salePrice = item.price - (item.price * item.discount / 100);

                            return (
                                <div key={item.id} className="px-3">
                                    <div className="group relative border border-black1/10 rounded-xl overflow-hidden bg-white">

                                        <span className="absolute top-4 left-4 z-10 bg-orange1 text-white text-sm font-monts font-bold px-4 py-2 rounded-md">
                                            {item.discount}% OFF
                                        </span>

                                        <NavLink to="/products">
                                            <div className="h-65 flex justify-center items-center bg-white overflow-hidden">
                                                <Img
                                                    src={item.img}
                                                    alt={item.title}
                                                    className="w-full h-full object-contain group-hover:scale-105 transition duration-500"
                                                />
                                            </div>
                                        </NavLink>

                                        <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition duration-300">
                                            <button className="w-10 h-10 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white">
                                                <FaRegHeart />
                                            </button>

                                            <button className="w-10 h-10 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white">
                                                <IoGitCompareOutline />
                                            </button>

                                            <button className="w-10 h-10 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white">
                                                <FaShoppingCart />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <h3 className="text-black1 text-lg font-monts font-bold leading-6 min-h-13">
                                                {item.title}
                                            </h3>

                                            <div className="flex items-center gap-3 mt-3">
                                                <span className="text-orange1 text-xl font-monts font-bold">
                                                    ${salePrice.toFixed(2)}
                                                </span>

                                                <span className="text-grey1 text-sm line-through">
                                                    ${Number(item.price).toFixed(2)}
                                                </span>
                                            </div>

                                            <div className="mt-5">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-black1 text-sm font-monts font-semibold">
                                                        Available
                                                    </span>

                                                    <span className="text-orange1 text-sm font-monts font-bold">
                                                        {item.available} / 100
                                                    </span>
                                                </div>

                                                <div className="w-full h-2.5 rounded-full bg-grey1/20 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full bg-orange1 transition-all duration-500"
                                                        style={{ width: `${item.available}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            );
                        })}
                    </Slider>

                </div>

            </div>
        </div>
    </section>
);

};

export default SpringSale;
