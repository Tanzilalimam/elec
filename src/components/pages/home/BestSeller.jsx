import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaRegHeart, FaHeart, FaShoppingCart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import Img from "../../../ui/Img";
import dummyData from "../../../dummy/dummyData";

const BestSeller = function () {

    const [wishlist, setWishlist] = useState([]);
    const [compare, setCompare] = useState([]);

    // Get 8 products
    const bestProducts = dummyData.products.slice(0, 6).map((item, index) => ({
    ...item,
    discount: index === 2 ? 30 : index === 5 ? 10 : 0
}));

    function handleWishlist(id) {
        setWishlist(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    }

    function handleCompare(id) {
        setCompare(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    }

    function handleCart(item) {
        console.log("Added to cart:", item);
    }

    return (
        <section className="my-20">
            <div className="container">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Best Seller Products - 50% */}
                    <div>

                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-black1 text-3xl font-monts font-bold capitalize">
                                Best Seller
                            </h2>

                            <NavLink
                                to="/products"
                                className="text-orange1 font-monts font-semibold hover:text-black1 transition"
                            >
                                View All
                            </NavLink>
                        </div>

                        <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">

                            {bestProducts.map((item) => {
                                const salePrice = item.price - (item.price * item.discount / 100);

                                return (
                                    <div
                                        key={item.id}
                                        className="group relative border border-black1/10 rounded-xl overflow-hidden bg-white"
                                    >

                                        {/* Discount Badge */}
                                        {item.discount > 0 && (
                                            <span className="absolute top-2 left-2 z-10 bg-orange1 text-white text-xs font-monts font-bold px-2 py-1 rounded-md">
                                                {item.discount}% OFF
                                            </span>
                                        )}

                                        {/* Product Image */}
                                        <NavLink to="/products">
                                            <div className="h-40 flex justify-center items-center overflow-hidden">
                                                <Img
                                                    src={item.img}
                                                    alt={item.title}
                                                    className="w-full h-full object-contain group-hover:scale-105 transition duration-500"
                                                />
                                            </div>
                                        </NavLink>

                                        {/* Hover Actions */}
                                        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition duration-300">

                                            <button
                                                onClick={() => handleWishlist(item.id)}
                                                className="w-8 h-8 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white"
                                            >
                                                {wishlist.includes(item.id) ? <FaHeart /> : <FaRegHeart />}
                                            </button>

                                            <button
                                                onClick={() => handleCompare(item.id)}
                                                className="w-8 h-8 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white"
                                            >
                                                <IoGitCompareOutline />
                                            </button>

                                            <button
                                                onClick={() => handleCart(item)}
                                                className="w-8 h-8 rounded-full bg-white shadow flex justify-center items-center text-black1 hover:bg-orange1 hover:text-white"
                                            >
                                                <FaShoppingCart />
                                            </button>

                                        </div>

                                        {/* Product Details */}
                                        <div className="p-3">

                                            <h3 className="text-black1 text-sm font-monts font-bold leading-5 min-h-10 line-clamp-2">
                                                {item.title}
                                            </h3>

                                            <div className="flex flex-wrap items-center gap-2 mt-2">

                                                <span className="text-orange1 font-monts font-bold">
                                                    ${salePrice.toFixed(2)}
                                                </span>

                                                {item.discount > 0 && (
                                                    <span className="text-grey1 text-xs line-through">
                                                        ${Number(item.price).toFixed(2)}
                                                    </span>
                                                )}

                                            </div>

                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    </div>

                    {/* Promotional Banner - 50% */}
                    <div className="relative min-h-100 rounded-xl overflow-hidden bg-black1">

                        <Img
                            src=""
                            alt="Buy one get one free electronics promotion"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/45"></div>

                        <div className="relative z-10 h-full min-h-100 flex flex-col justify-center items-center p-8 md:p-12 gap-5">

                            <span className="text-orange1 font-monts font-bold uppercase tracking-widest">
                                Special Offer
                            </span>

                            <h2 className="w-80 text-white text-4xl md:text-5xl text-center font-monts font-bold leading-tight">
                                Buy One Get One Free !
                            </h2>

                            <p className="text-white text-center font-monts leading-7 max-w-100">
                                50% off promo for all headphones & earphones.
                            </p>

                            <NavLink
                                to="/products"
                                className="inline-block mt-3 bg-orange1 text-white font-monts font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-orange1 transition duration-300"
                            >
                                Shop Now
                            </NavLink>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default BestSeller;
