
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
    FaShoppingCart,
    FaHeart,
    FaShareAlt,
    FaArrowRight
} from "react-icons/fa";
import dummyData from "../../../dummy/dummyData";

const RelatedPros = function () {
    const { id } = useParams();

    const [wishlist, setWishlist] = useState([]);
    const [cartItem, setCartItem] = useState(null);

    // Get five products, excluding the currently viewed product
    const relatedProducts = dummyData.legacyProducts
        .filter((item) => item.id !== Number(id))
        .slice(0, 5);

    // Wishlist toggle
    const handleWishlist = (productId) => {
        setWishlist((prev) =>
            prev.includes(productId)
                ? prev.filter((item) => item !== productId)
                : [...prev, productId]
        );
    };

    // Share product link
    const handleShare = async (productId) => {
        const url = `${window.location.origin}/product/${productId}`;

        try {
            await navigator.clipboard.writeText(url);
            alert("Product link copied!");
        } catch {
            alert("Unable to copy product link.");
        }
    };

    return (
        <section className="w-full">

            {/* Heading */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-black1 text-2xl md:text-3xl font-monts font-bold">
                    Related Products
                </h2>

                <Link
                    to="/product"
                    className="flex items-center gap-2 text-orange1 text-sm font-monts font-semibold hover:gap-4 transition-all"
                >
                    View All
                    <FaArrowRight />
                </Link>
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-6">

                {relatedProducts.map((item) => (
                    <div
                        key={item.id}
                        className="group relative border border-transparent hover:border-black1/15 rounded-lg p-2 sm:p-3 transition-all"
                    >

                        {/* Product Image */}
                        <div className="relative w-full aspect-square bg-[#d9d9d9] overflow-hidden rounded-sm">

                            <Link to={`/product/${item.id}`}>
                                {item.img && (
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                                    />
                                )}
                            </Link>

                            {/* Discount */}
                            {item.discount > 0 && (
                                <span className="absolute top-2 right-2 bg-orange1 text-white text-xs font-monts font-bold px-2 py-1 rounded-sm">
                                    {item.discount}%
                                </span>
                            )}

                            {/* Hover Actions */}
                            <div className="absolute bottom-2 right-2 flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">

                                <button
                                    type="button"
                                    onClick={() => setCartItem(item.id)}
                                    className="w-8 h-8 rounded-full bg-orange1 text-white flex items-center justify-center shadow-sm hover:bg-black1 transition"
                                    aria-label="Add to cart"
                                    title="Add to cart"
                                >
                                    <FaShoppingCart size={12} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleWishlist(item.id)}
                                    className={`w-8 h-8 rounded-full bg-white border flex items-center justify-center shadow-sm transition ${
                                        wishlist.includes(item.id)
                                            ? "text-orange1 border-orange1"
                                            : "text-grey1 border-black1/10 hover:text-orange1"
                                    }`}
                                    aria-label="Add to wishlist"
                                    title="Wishlist"
                                >
                                    <FaHeart size={12} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleShare(item.id)}
                                    className="w-8 h-8 rounded-full bg-white border border-black1/10 text-grey1 flex items-center justify-center shadow-sm hover:text-orange1 transition"
                                    aria-label="Share product"
                                    title="Share"
                                >
                                    <FaShareAlt size={12} />
                                </button>

                            </div>
                        </div>

                        {/* Product Information */}
                        <Link to={`/product/${item.id}`} className="block">

                            <p className="text-grey1 text-[10px] uppercase tracking-widest font-monts mt-4">
                                {item.category}
                            </p>

                            <h3 className="text-black1 text-xs sm:text-sm font-monts font-bold mt-2 leading-5 line-clamp-2 min-h-10 hover:text-orange1 transition">
                                {item.name}
                            </h3>

                            {/* Rating */}
                            <div className="flex items-center gap-1 mt-2">
                                <div className="flex text-yellow1 text-xs">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star}>
                                            {star <= item.rating ? "★" : "☆"}
                                        </span>
                                    ))}
                                </div>

                                <span className="text-grey1 text-[10px] font-monts">
                                    ({item.reviews})
                                </span>
                            </div>

                            {/* Price */}
                            <div className="flex flex-wrap items-center gap-2 mt-2">

                                <span className={`text-sm font-monts font-bold ${
                                    item.discount > 0
                                        ? "text-orange1"
                                        : "text-black1"
                                }`}>
                                    ${item.price.toLocaleString("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </span>

                                {item.oldPrice > item.price && (
                                    <span className="text-grey1 text-[10px] font-monts line-through">
                                        ${item.oldPrice.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </span>
                                )}

                            </div>
                        </Link>

                        {cartItem === item.id && (
                            <p className="text-green-600 text-xs font-monts mt-2">
                                Added to cart!
                            </p>
                        )}

                    </div>
                ))}

            </div>

        </section>
    );
};

export default RelatedPros;
