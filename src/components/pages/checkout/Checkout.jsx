import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import dummyData from "../../../dummy/dummyData";

const Checkout = function () {
    const [cartProducts, setCartProducts] = useState([]);
    const [orderMessage, setOrderMessage] = useState("");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        address: "",
        country: "Indonesia",
        state: "Kalimantan Timur",
        city: "Samarinda",
        zip: "",
        notes: ""
    });

    const shippingFee = 10;

    useEffect(() => {
        function updateCart() {
            const savedCart = JSON.parse(
                localStorage.getItem("elec-cart") || "[]"
            );

            const products = savedCart.map((cartItem) => {
                const product = dummyData.legacyProducts.find(
                    item => Number(item.id) === Number(cartItem.id)
                );

                if (!product) return null;

                return {
                    ...product,
                    quantity: Number(cartItem.quantity) || 1,
                    variant: cartItem.variant || "Standard"
                };
            }).filter(Boolean);

            setCartProducts(products);
        }

        updateCart();

        window.addEventListener("cartUpdated", updateCart);
        window.addEventListener("storage", updateCart);

        return () => {
            window.removeEventListener("cartUpdated", updateCart);
            window.removeEventListener("storage", updateCart);
        };
    }, []);

    const subtotal = cartProducts.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const total = subtotal + (cartProducts.length > 0 ? shippingFee : 0);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (cartProducts.length === 0) {
            setOrderMessage("Your cart is empty. Please add products first.");
            return;
        }

        setOrderMessage(
            "Your billing details are ready. Connect your payment process to complete the order."
        );
    }

    const inputStyle =
        "w-full h-13 px-4 border border-black1/20 rounded-lg outline-none text-sm font-monts text-black1 placeholder:text-grey1 focus:border-orange1 transition";

    const labelStyle =
        "block text-black1 text-sm font-monts font-semibold mb-3";

    return (
        <section className="w-full">

            {/* Checkout heading */}
            <div className="text-center mb-16">
                <h1 className="text-black1 text-3xl md:text-4xl font-monts font-bold">
                    Checkout
                </h1>

                {/* Checkout steps */}
                <div className="flex justify-center items-center gap-8 mt-7">

                    <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-orange1 text-white flex items-center justify-center text-sm font-monts font-bold">
                            01
                        </span>

                        <span className="text-black1 font-monts font-semibold border-b-2 border-orange1 pb-2">
                            Information
                        </span>
                    </div>

                    <span className="text-grey1/50 font-monts font-semibold">
                        Shipping
                    </span>

                    <span className="text-grey1/50 font-monts font-semibold">
                        Payment
                    </span>

                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-8 lg:gap-10 items-start">

                    {/* Billing details */}
                    <div>
                        <h2 className="text-black1 text-2xl font-monts font-bold mb-7">
                            Billing Details
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-5">

                            {/* First name */}
                            <div>
                                <label className={labelStyle}>
                                    First Name <span className="text-orange1">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="Amelia Robert"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Last name */}
                            <div>
                                <label className={labelStyle}>
                                    Last Name <span className="text-orange1">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Watson"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className={labelStyle}>
                                    Phone Number <span className="text-orange1">*</span>
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+123 456 7890"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className={labelStyle}>
                                    Email Address <span className="text-orange1">*</span>
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="amelia.watson@eshop.com"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Address */}
                            <div className="sm:col-span-2">
                                <label className={labelStyle}>
                                    Address <span className="text-orange1">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Home Address, Auxiliary St. 12345, Anywhere State"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Country */}
                            <div>
                                <label className={labelStyle}>
                                    Country <span className="text-orange1">*</span>
                                </label>

                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                >
                                    <option value="Indonesia">Indonesia</option>
                                    <option value="Bangladesh">Bangladesh</option>
                                    <option value="United States">United States</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                </select>
                            </div>

                            {/* State */}
                            <div>
                                <label className={labelStyle}>
                                    State <span className="text-orange1">*</span>
                                </label>

                                <select
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                >
                                    <option value="Kalimantan Timur">Kalimantan Timur</option>
                                    <option value="Dhaka">Dhaka</option>
                                    <option value="Chattogram">Chattogram</option>
                                    <option value="California">California</option>
                                    <option value="London">London</option>
                                </select>
                            </div>

                            {/* City */}
                            <div>
                                <label className={labelStyle}>
                                    City <span className="text-orange1">*</span>
                                </label>

                                <select
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className={inputStyle}
                                    required
                                >
                                    <option value="Samarinda">Samarinda</option>
                                    <option value="Tangail">Tangail</option>
                                    <option value="Dhaka">Dhaka</option>
                                    <option value="Chattogram">Chattogram</option>
                                    <option value="New York">New York</option>
                                    <option value="London">London</option>
                                </select>
                            </div>

                            {/* ZIP */}
                            <div>
                                <label className={labelStyle}>
                                    ZIP Code
                                </label>

                                <input
                                    type="text"
                                    name="zip"
                                    value={formData.zip}
                                    onChange={handleChange}
                                    placeholder="555555"
                                    className={inputStyle}
                                />
                            </div>

                            {/* Order notes */}
                            <div className="sm:col-span-2">
                                <label className={labelStyle}>
                                    Order Notes
                                </label>

                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    placeholder="Enter your order notes ..."
                                    rows="5"
                                    className="w-full p-4 border border-black1/20 rounded-lg outline-none text-sm font-monts text-black1 placeholder:text-grey1 focus:border-orange1 transition resize-none"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Order summary */}
                    <div className="bg-[#f5f5f5] rounded-2xl p-6 md:p-7">

                        <h3 className="text-black1 text-lg font-monts font-bold mb-7">
                            Order Summary
                        </h3>

                        {cartProducts.length > 0 ? (
                            <div>
                                {cartProducts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="grid grid-cols-[1fr_auto_auto] gap-3 py-4 border-b border-black1/15"
                                    >
                                        <div>
                                            <p className="text-black1 text-sm font-monts leading-5">
                                                {item.name}
                                            </p>

                                            {item.variant && (
                                                <p className="text-grey1 text-xs font-monts mt-1">
                                                    {item.variant}
                                                </p>
                                            )}
                                        </div>

                                        <span className="text-black1 text-sm font-monts font-semibold">
                                            {item.quantity}
                                        </span>

                                        <span className="text-black1 text-sm font-monts font-bold whitespace-nowrap">
                                            ${(item.price * item.quantity).toLocaleString("en-US", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </span>
                                    </div>
                                ))}

                            </div>
                        ) : (
                            <div className="py-8 text-center">
                                <p className="text-grey1 text-sm font-monts">
                                    Your cart is currently empty.
                                </p>

                                <Link
                                    to="/product"
                                    className="inline-block text-orange1 text-sm font-monts font-semibold mt-3 hover:underline"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        )}

                        {/* Shipping */}
                        <div className="flex justify-between items-center py-5 border-b border-black1/15">
                            <span className="text-grey1 text-sm font-monts">
                                Shipping Fee
                            </span>

                            <span className="text-black1 text-sm font-monts font-bold">
                                ${cartProducts.length > 0 ? shippingFee.toFixed(2) : "0.00"}
                            </span>
                        </div>

                        {/* Total */}
                        <div className="bg-white rounded-xl p-4 mt-6">

                            <div className="flex justify-between items-center mb-5">
                                <span className="text-black1 text-sm font-monts font-bold">
                                    Total
                                </span>

                                <span className="text-black1 text-lg font-monts font-bold">
                                    ${total.toLocaleString("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </span>
                            </div>

                            <button
                                type="submit"
                                disabled={cartProducts.length === 0}
                                className="w-full py-4 bg-orange1 text-white text-sm font-monts font-bold rounded-lg hover:bg-black1 transition disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Order Now
                            </button>

                        </div>

                        {orderMessage && (
                            <p className="text-orange1 text-xs font-monts mt-4 leading-5">
                                {orderMessage}
                            </p>
                        )}

                    </div>

                </div>
            </form>

        </section>
    );
};

export default Checkout;
