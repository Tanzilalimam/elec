import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    FaStar,
    FaRegHeart,
    FaHeart,
    FaShoppingCart,
    FaShareAlt,
    FaThLarge,
    FaList,
    FaChevronLeft,
    FaChevronRight
} from "react-icons/fa";
import dummyData from "../../../dummy/dummyData";

const Proshelf = function ({
    products,
    totalProducts,
    currentPage,
    totalPages,
    productsPerPage,
    sortBy,
    view,
    onSortChange,
    onViewChange,
    onPageChange,
    startIndex
}) {
    const [wishlist, setWishlist] = useState([]);
    const [cart, setCart] = useState([]);

useEffect(() => {
    function updateCart() {
        const savedCart = JSON.parse(
            localStorage.getItem("elec-cart") || "[]"
        );

        setCart(savedCart.map(item => Number(item.id)));
    }

    updateCart();

    window.addEventListener("cartUpdated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
        window.removeEventListener("cartUpdated", updateCart);
        window.removeEventListener("storage", updateCart);
    };
}, []);

    function toggleWishlist(id) {
        setWishlist(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    }

    function addToCart(product) {
    const savedCart = JSON.parse(
        localStorage.getItem("elec-cart") || "[]"
    );

    const existingProduct = savedCart.find(
        item => Number(item.id) === Number(product.id)
    );

    let updatedCart;

    if (existingProduct) {
        updatedCart = savedCart.map(item =>
            Number(item.id) === Number(product.id)
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    } else {
        updatedCart = [
            ...savedCart,
            {
                id: product.id,
                quantity: 1,
                variant: "Standard"
            }
        ];
    }

    localStorage.setItem("elec-cart", JSON.stringify(updatedCart));

    setCart(updatedCart.map(item => Number(item.id)));

    window.dispatchEvent(new Event("cartUpdated"));
}

    function getPageNumbers() {
        const pages = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 3) {
                pages.push("...");
            }

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push("...");
            }

            pages.push(totalPages);
        }

        return pages;
    }

    const firstProduct = totalProducts === 0 ? 0 : startIndex + 1;
    const lastProduct = Math.min(startIndex + productsPerPage, totalProducts);

    return (
        <div className="min-w-0">

            {/* Shelf heading */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-8">

                <div>
                    <h1 className="text-black1 text-3xl md:text-4xl font-monts font-bold capitalize">
                        Products
                    </h1>

                    <p className="text-grey1 text-sm font-monts mt-2">
                        Showing {firstProduct}-{lastProduct} of {totalProducts} products
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">

                    <div className="flex items-center gap-3">
                        <label
                            htmlFor="product-sort"
                            className="text-black1 text-sm font-monts"
                        >
                            Sort by:
                        </label>

                        <select
                            id="product-sort"
                            value={sortBy}
                            onChange={e => onSortChange(e.target.value)}
                            className="border border-black1/20 rounded-lg px-3 py-3 text-sm font-monts text-black1 outline-none focus:border-orange1"
                        >
                            <option value="featured">Featured</option>
                            <option value="popular">Popularity</option>
                            <option value="rating">Rating</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onViewChange("grid")}
                            aria-label="Grid view"
                            className={`p-3 rounded-lg trans ${
                                view === "grid"
                                    ? "bg-orange1 text-white"
                                    : "bg-[#f4f4f4] text-black1 hover:text-orange1"
                            }`}
                        >
                            <FaThLarge />
                        </button>

                        <button
                            onClick={() => onViewChange("list")}
                            aria-label="List view"
                            className={`p-3 rounded-lg trans ${
                                view === "list"
                                    ? "bg-orange1 text-white"
                                    : "bg-[#f4f4f4] text-black1 hover:text-orange1"
                            }`}
                        >
                            <FaList />
                        </button>
                    </div>

                </div>
            </div>

            {/* Product cards */}
            {products.length > 0 ? (
                <div className={
                    view === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
                        : "flex flex-col gap-5"
                }>

                    {products.map(item => {
                        const image = item.img || dummyData.products[0]?.img;

                        return (
                            <article
                                key={item.id}
                                className={`group border border-black1/10 rounded-xl overflow-hidden bg-white hover:shadow-lg trans ${
                                    view === "list"
                                        ? "flex flex-col sm:flex-row"
                                        : "flex flex-col"
                                }`}
                            >

                                {/* Image */}
                                <div className={`relative bg-[#f4f4f4] overflow-hidden ${
                                    view === "list"
                                        ? "w-full sm:w-64 shrink-0 h-64"
                                        : "h-56"
                                }`}>

                                    <Link to={`/product/${item.id}`} className="block w-full h-full">
                                        <img
                                            src={image}
                                            alt={item.name}
                                            className="w-full h-full object-contain p-5 group-hover:scale-105 trans"
                                        />
                                    </Link>

                                    {item.discount > 0 && (
                                        <span className="absolute top-3 left-3 bg-orange1 text-white text-xs font-monts font-bold px-3 py-2 rounded">
                                            {item.discount}% OFF
                                        </span>
                                    )}

                                    {/* Product actions */}
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 trans">

                                        <button
                                            onClick={() => addToCart(item)}
                                            aria-label="Add to cart"
                                            className={`w-11 h-11 rounded-full flex items-center justify-center shadow-md trans ${
                                                cart.includes(item.id)
                                                    ? "bg-orange1 text-white"
                                                    : "bg-white text-black1 hover:bg-orange1 hover:text-white"
                                            }`}
                                        >
                                            <FaShoppingCart />
                                        </button>

                                        <button
                                            onClick={() => toggleWishlist(item.id)}
                                            aria-label="Add to wishlist"
                                            className={`w-11 h-11 rounded-full flex items-center justify-center shadow-md trans ${
                                                wishlist.includes(item.id)
                                                    ? "bg-orange1 text-white"
                                                    : "bg-white text-black1 hover:bg-orange1 hover:text-white"
                                            }`}
                                        >
                                            {wishlist.includes(item.id)
                                                ? <FaHeart />
                                                : <FaRegHeart />
                                            }
                                        </button>

                                        <button
                                            onClick={() => navigator.clipboard?.writeText(item.name)}
                                            aria-label="Copy product name"
                                            className="w-11 h-11 rounded-full bg-white text-black1 flex items-center justify-center shadow-md hover:bg-orange1 hover:text-white trans"
                                        >
                                            <FaShareAlt />
                                        </button>

                                    </div>
                                </div>

                                {/* Product information */}
                                <div className="p-5 flex flex-col flex-1">

                                    <span className="text-grey1 text-xs font-monts uppercase tracking-[2px] mb-3">
                                        {item.category}
                                    </span>

                                    <h3 className="text-black1 text-base font-monts font-semibold leading-6 min-h-12">
                                        <Link
                                            to={`/product/${item.id}`}
                                            className="hover:text-orange1 trans"
                                        >
                                            {item.name}
                                        </Link>
                                    </h3>

                                    <div className="flex items-center gap-1 mt-4">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <FaStar
                                                key={star}
                                                className={`text-sm ${
                                                    star <= item.rating
                                                        ? "text-yellow1"
                                                        : "text-gray-300"
                                                }`}
                                            />
                                        ))}

                                        <span className="text-grey1 text-xs font-monts ml-2">
                                            ({item.reviews})
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 mt-5">
                                        <span className="text-black1 text-xl font-monts font-bold">
                                            ${item.price.toLocaleString("en-US", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </span>

                                        {item.oldPrice && (
                                            <span className="text-grey1 text-sm font-monts line-through">
                                                ${item.oldPrice.toLocaleString("en-US", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </span>
                                        )}
                                    </div>

                                    {cart.includes(item.id) && (
                                        <p className="text-orange1 text-xs font-monts font-semibold mt-3">
                                            Added to cart
                                        </p>
                                    )}

                                </div>
                            </article>
                        );
                    })}

                </div>
            ) : (
                <div className="py-20 text-center bg-[#f4f4f4] rounded-xl">
                    <h3 className="text-black1 text-xl font-monts font-bold">
                        No products found
                    </h3>

                    <p className="text-grey1 font-monts mt-3">
                        Try changing your filters to see more products.
                    </p>
                </div>
            )}

            {/* Pagination */}
            {totalProducts > 0 && (
                <div className="flex flex-wrap justify-center items-center gap-3 mt-12">

                    <button
                        onClick={() => onPageChange(page => Math.max(1, page - 1))}
                        disabled={currentPage === 1}
                        aria-label="Previous page"
                        className="w-10 h-10 rounded-lg border border-black1/15 flex items-center justify-center text-black1 hover:bg-orange1 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed trans"
                    >
                        <FaChevronLeft />
                    </button>

                    {getPageNumbers().map((page, index) => (
                        page === "..." ? (
                            <span
                                key={`dots-${index}`}
                                className="text-black1 font-monts px-1"
                            >
                                ...
                            </span>
                        ) : (
                            <button
                                key={page}
                                onClick={() => onPageChange(page)}
                                className={`w-10 h-10 rounded-lg font-monts font-semibold trans ${
                                    currentPage === page
                                        ? "bg-orange1 text-white"
                                        : "border border-black1/15 text-black1 hover:bg-orange1 hover:text-white"
                                }`}
                            >
                                {page}
                            </button>
                        )
                    ))}

                    <button
                        onClick={() => onPageChange(page => Math.min(totalPages, page + 1))}
                        disabled={currentPage === totalPages}
                        aria-label="Next page"
                        className="w-10 h-10 rounded-lg border border-black1/15 flex items-center justify-center text-black1 hover:bg-orange1 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed trans"
                    >
                        <FaChevronRight />
                    </button>

                </div>
            )}

        </div>
    );
};

export default Proshelf;
