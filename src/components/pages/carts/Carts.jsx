
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FaMinus,
    FaPlus,
    FaTrashAlt,
    FaShareAlt
} from "react-icons/fa";
import dummyData from "../../../dummy/dummyData";

const CART_KEY = "elec-cart";

const Carts = function () {
    const [cart, setCart] = useState([]);
    const [coupon, setCoupon] = useState("");
    const [couponMessage, setCouponMessage] = useState("");

    // Load cart from localStorage
    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        setCart(savedCart);

        const handleCartUpdate = () => {
            const updatedCart = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );
            setCart(updatedCart);
        };

        window.addEventListener("cartUpdated", handleCartUpdate);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdate);
        };
    }, []);

    // Match saved cart items with product data
    const cartProducts = cart.map((cartItem) => {
        const product = dummyData.legacyProducts.find(
            (item) => item.id === cartItem.id
        );

        return product ? { ...product, ...cartItem } : null;
    }).filter(Boolean);

    // Save cart
    const saveCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("cartUpdated"));
    };

    // Quantity controls
    const handleQuantity = (id, type) => {
        const updatedCart = cart.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    quantity: type === "increase"
                        ? item.quantity + 1
                        : Math.max(1, item.quantity - 1)
                };
            }

            return item;
        });

        saveCart(updatedCart);
    };

    // Remove product
    const handleRemove = (id) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        saveCart(updatedCart);
    };

    // Share product
    const handleShare = async (id) => {
        const url = `${window.location.origin}/product/${id}`;

        try {
            await navigator.clipboard.writeText(url);
            alert("Product link copied!");
        } catch {
            alert("Unable to copy product link.");
        }
    };

    // Subtotal
    const subtotal = cartProducts.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    // Coupon
    const handleCoupon = (e) => {
        e.preventDefault();

        if (!coupon.trim()) {
            setCouponMessage("Please enter a coupon code.");
            return;
        }

        setCouponMessage("Coupon codes are not configured yet.");
    };

    return (
        <section className="w-full">

            {/* Heading */}
            <h1 className="text-black1 text-3xl md:text-4xl font-monts font-bold mb-7">
                Your Cart
            </h1>

            {cartProducts.length === 0 ? (

                /* Empty Cart */
                <div className="w-full py-20 flex flex-col items-center justify-center bg-[#f8f8f8] rounded-lg">
                    <h2 className="text-black1 text-xl md:text-2xl font-monts font-bold">
                        Your Cart is Empty
                    </h2>

                    <p className="text-grey1 text-sm font-monts mt-3">
                        Looks like you haven't added anything to your cart yet.
                    </p>

                    <Link
                        to="/product"
                        className="mt-6 bg-orange1 text-white font-monts font-bold px-8 py-3 rounded-md hover:bg-black1 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>

            ) : (

                <>
                    {/* Table Header */}
                    <div className="hidden lg:grid grid-cols-[2.5fr_0.8fr_0.8fr_1fr] gap-5 items-center bg-[#f5f5f5] rounded-lg px-7 py-5 text-xs font-monts font-bold text-black1 uppercase">
                        <span>Product</span>
                        <span>Price</span>
                        <span>Qty</span>
                        <span>Total</span>
                    </div>

                    {/* Cart Products */}
                    <div className="flex flex-col">

                        {cartProducts.map((item) => (
                            <div
                                key={item.id}
                                className="relative grid grid-cols-1 lg:grid-cols-[2.5fr_0.8fr_0.8fr_1fr] gap-5 lg:gap-5 items-center px-4 lg:px-5 py-5 lg:py-4 border border-transparent hover:border-black1/15 rounded-lg transition"
                            >

                                {/* Product */}
                                <div className="flex items-center gap-5 min-w-0">

                                    <Link
                                        to={`/product/${item.id}`}
                                        className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-[#d9d9d9] flex items-center justify-center"
                                    >
                                        {item.img && (
                                            <img
                                                src={item.img}
                                                alt={item.name}
                                                className="w-full h-full object-contain p-2"
                                            />
                                        )}
                                    </Link>

                                    <div className="flex flex-col items-start min-w-0">
                                        <span className="text-grey1 text-[10px] uppercase tracking-[2px] font-monts">
                                            {item.category}
                                        </span>

                                        <Link
                                            to={`/product/${item.id}`}
                                            className="text-black1 text-sm font-monts font-bold leading-5 mt-2 hover:text-orange1 transition line-clamp-2"
                                        >
                                            {item.name}
                                        </Link>

                                        <p className="text-grey1 text-xs font-monts mt-5">
                                            <span className="text-black1 font-bold">
                                                Variant:
                                            </span>{" "}
                                            {item.variant || "Standard"}
                                        </p>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="flex items-center justify-between lg:block">
                                    <span className="text-grey1 text-xs font-monts lg:hidden">
                                        Price
                                    </span>

                                    <span className="text-black1 text-sm font-monts font-bold">
                                        ${item.price.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </span>
                                </div>

                                {/* Quantity */}
                                <div className="flex items-center justify-between lg:justify-start">
                                    <span className="text-grey1 text-xs font-monts lg:hidden">
                                        Quantity
                                    </span>

                                    <div className="flex items-center gap-3">

                                        <button
                                            type="button"
                                            onClick={() => handleQuantity(item.id, "decrease")}
                                            disabled={item.quantity <= 1}
                                            className="text-black1 hover:text-orange1 disabled:opacity-30"
                                            aria-label="Decrease quantity"
                                        >
                                            <FaMinus size={11} />
                                        </button>

                                        <span className="w-6 h-6 rounded-full bg-[#f5f5f5] flex items-center justify-center text-black1 text-xs font-monts">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => handleQuantity(item.id, "increase")}
                                            className="text-black1 hover:text-orange1"
                                            aria-label="Increase quantity"
                                        >
                                            <FaPlus size={11} />
                                        </button>

                                    </div>
                                </div>

                                {/* Total */}
                                <div className="flex items-center justify-between lg:justify-start">
                                    <span className="text-grey1 text-xs font-monts lg:hidden">
                                        Total
                                    </span>

                                    <span className="text-black1 text-sm font-monts font-bold">
                                        ${(item.price * item.quantity).toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </span>
                                </div>

                                {/* Actions */}
                                <div className="absolute right-4 top-4 lg:static lg:absolute lg:right-5 lg:top-1/2 lg:-translate-y-1/2 flex flex-col gap-3">

                                    <button
                                        type="button"
                                        onClick={() => handleRemove(item.id)}
                                        className="w-8 h-8 rounded-full bg-orange1 text-white flex items-center justify-center hover:bg-black1 transition"
                                        aria-label="Remove product"
                                        title="Remove product"
                                    >
                                        <FaTrashAlt size={12} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleShare(item.id)}
                                        className="w-8 h-8 rounded-full border border-orange1/40 text-orange1 flex items-center justify-center hover:bg-orange1 hover:text-white transition"
                                        aria-label="Share product"
                                        title="Share product"
                                    >
                                        <FaShareAlt size={12} />
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Coupon and Subtotal */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-5">

                        {/* Coupon */}
                        <div>
                            <form
                                onSubmit={handleCoupon}
                                className="flex items-center border border-black1/15 rounded-md p-2"
                            >
                                <input
                                    type="text"
                                    value={coupon}
                                    onChange={(e) => setCoupon(e.target.value)}
                                    placeholder="Enter coupon code (ex: FIRSTPAY)"
                                    className="w-full min-w-0 px-2 py-3 text-xs font-monts outline-none"
                                />

                                <button
                                    type="submit"
                                    className="shrink-0 px-3 text-black1 text-xs font-monts font-bold underline hover:text-orange1"
                                >
                                    Apply Code
                                </button>
                            </form>

                            {couponMessage && (
                                <p className="text-grey1 text-xs font-monts mt-2">
                                    {couponMessage}
                                </p>
                            )}
                        </div>

                        {/* Subtotal */}
                        <div className="flex flex-col gap-5">

                            <div className="flex items-center justify-between bg-[#f5f5f5] rounded-md px-5 py-4">
                                <span className="text-black1 text-xs font-monts font-bold uppercase">
                                    Sub Total
                                </span>

                                <div className="flex items-center gap-3">
                                    <span className="text-orange1 text-lg font-monts font-bold">
                                        ${subtotal.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </span>

                                    <span className="text-grey1 text-[10px] font-monts">
                                        (excl. shipping fee)
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-5">
                                <Link
                                    to="/product"
                                    className="text-black1 text-sm font-monts font-bold hover:text-orange1 transition"
                                >
                                    Continue Shopping
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => saveCart(cart)}
                                    className="bg-orange1 text-white text-sm font-monts font-bold px-7 py-3 rounded-md hover:bg-black1 transition"
                                >
                                    Update Cart
                                </button>
                            </div>

                        </div>

                    </div>
                </>
            )}

        </section>
    );
};

export default Carts;
