
import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
    FaRegHeart,
    FaHeart,
    FaShoppingCart,
} from "react-icons/fa";

import { IoGitCompareOutline } from "react-icons/io5";
import { BsFillGridFill } from "react-icons/bs";
import { FaList } from "react-icons/fa6";

import Img from "../../../ui/Img";
import Btn from "../../../ui/Btn";
import dummyData from "../../../dummy/dummyData";

const Newproducts = function () {
    const [view, setView] = useState("grid");
    const [sortBy, setSortBy] = useState("default");
    const [category, setCategory] = useState("all");
    const [showQuantity, setShowQuantity] = useState(4);

    const [wishlist, setWishlist] = useState([]);
    const [compare, setCompare] = useState([]);
    const [cart, setCart] = useState([]);

    // Prepare products
    const products = dummyData.products.map((item) => ({
        ...item,
        category: item.pName,
    }));

    // Filter products
    let filteredProducts = products.filter((item) => {
        return category === "all" || item.category === category;
    });

    // Sort products
    if (sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
        filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
        filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
    }

    // Display only the selected quantity
    const visibleProducts = filteredProducts.slice(0, showQuantity);

    // Wishlist
    function handleWishlist(id) {
        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    }

    // Compare
    function handleCompare(id) {
        setCompare((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    }

    // Cart
    function handleCart(item) {
        setCart((prev) => [...prev, item]);
        console.log("Added to cart:", item);
    }

    // Load more products
    function handleLoadMore() {
        setShowQuantity((prev) =>
            Math.min(prev + 4, filteredProducts.length)
        );
    }

    // Show fewer products
    function handleShowLess() {
        setShowQuantity(4);
    }

    return (
        <section className="py-20">
            <div className="container">

                {/* Heading */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-black1 text-3xl font-monts font-bold capitalize">
                            New Products
                        </h2>

                        <p className="text-grey1 text-sm font-monts mt-2">
                            Discover our latest electronic products
                        </p>
                    </div>

                    <NavLink
                        to="/newarrival"
                        className="text-orange1 font-monts font-bold capitalize hover:underline"
                    >
                        View All
                    </NavLink>
                </div>

                {/* Toolbar */}
                <div className="flex flex-wrap justify-between items-center gap-5 mb-10">

                    {/* Category filter */}
                    <div className="flex items-center gap-3">
                        <label className="text-black1 font-monts text-sm">
                            Category:
                        </label>

                        <select
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                setShowQuantity(4);
                            }}
                            className="border border-black1/20 rounded-lg py-3 px-4 text-sm font-monts outline-none"
                        >
                            <option value="all">All Products</option>

                            {[...new Set(products.map((item) => item.category))].map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sort */}
                    <div className="flex items-center gap-3">
                        <label className="text-black1 font-monts text-sm">
                            Sort By:
                        </label>

                        <select
                            value={sortBy}
                            onChange={(e) => {
                                setSortBy(e.target.value);
                                setShowQuantity(4);
                            }}
                            className="border border-black1/20 rounded-lg py-3 px-4 text-sm font-monts outline-none"
                        >
                            <option value="default">Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                        </select>
                    </div>

                    {/* Grid / List */}
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setView("grid")}
                            className={`p-3 rounded-lg ${
                                view === "grid"
                                    ? "bg-orange1 text-white"
                                    : "bg-grey1/10 text-black1"
                            }`}
                            aria-label="Grid view"
                        >
                            <BsFillGridFill />
                        </button>

                        <button
                            type="button"
                            onClick={() => setView("list")}
                            className={`p-3 rounded-lg ${
                                view === "list"
                                    ? "bg-orange1 text-white"
                                    : "bg-grey1/10 text-black1"
                            }`}
                            aria-label="List view"
                        >
                            <FaList />
                        </button>
                    </div>
                </div>

                {/* Products */}
                <div
                    className={
                        view === "grid"
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                            : "flex flex-col gap-6"
                    }
                >
                    {visibleProducts.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className={`group border border-black1/10 rounded-xl overflow-hidden ${
                                view === "list"
                                    ? "flex flex-col sm:flex-row"
                                    : ""
                            }`}
                        >
                            {/* Image */}
                            <div
                                className={`relative bg-grey1/10 overflow-hidden ${
                                    view === "list"
                                        ? "w-full sm:w-65 h-65 shrink-0"
                                        : "h-65"
                                }`}
                            >
                                <Img
                                    src={item.img}
                                    alt={item.pName}
                                    className="w-full h-full object-contain p-5 group-hover:scale-105 transition duration-500"
                                />

                                {/* Actions */}
                                <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition duration-300">

                                    <button
                                        type="button"
                                        onClick={() => handleWishlist(item.id)}
                                        className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white"
                                        aria-label="Wishlist"
                                    >
                                        {wishlist.includes(item.id)
                                            ? <FaHeart className="text-red-500" />
                                            : <FaRegHeart />
                                        }
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleCompare(item.id)}
                                        className={`w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white ${
                                            compare.includes(item.id)
                                                ? "text-orange1"
                                                : ""
                                        }`}
                                        aria-label="Compare"
                                    >
                                        <IoGitCompareOutline />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleCart(item)}
                                        className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-orange1 hover:text-white"
                                        aria-label="Add to cart"
                                    >
                                        <FaShoppingCart />
                                    </button>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="p-5 flex flex-col gap-3 flex-1">

                                <span className="text-grey1 text-sm font-monts capitalize">
                                    {item.pName}
                                </span>

                                <NavLink to={`/product/${item.id}`}>
                                    <h3 className="text-black1 text-base font-monts font-bold leading-6 line-clamp-2 hover:text-orange1 transition">
                                        {item.title}
                                    </h3>
                                </NavLink>

                                <span className="text-orange1 text-lg font-monts font-bold">
                                    ${Number(item.price).toFixed(2)}
                                </span>

                                {view === "list" && (
                                    <p className="text-grey1 text-sm font-monts leading-6">
                                        Explore this product and discover its features.
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty state */}
                {visibleProducts.length === 0 && (
                    <div className="py-16 text-center">
                        <h3 className="text-xl font-monts font-bold text-black1">
                            No products found
                        </h3>

                        <p className="text-grey1 mt-2">
                            Try selecting another category.
                        </p>
                    </div>
                )}

                {/* Load More / Show Less */}
                <div className="flex justify-center gap-4 mt-12">

                    {showQuantity < filteredProducts.length && (
                        <Btn
                            text="Load More"
                            onClick={handleLoadMore}
                            className="hover:bg-black1 transition duration-300"
                        />
                    )}

                    {showQuantity > 4 && (
                        <Btn
                            text="Show Less"
                            onClick={handleShowLess}
                            className="hover:bg-black1 transition duration-300"
                        />
                    )}

                </div>

            </div>
        </section>
    );
};

export default Newproducts;
