import { useState } from "react";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { NavLink } from "react-router-dom";

const Faq = function () {

    const [openItems, setOpenItems] = useState([]);

    const faqItems = [
        {
            id: 1,
            label: "How can I place an order?",
            text: "Browse our products, select your favorite item, add it to your cart, and proceed to checkout to complete your order."
        },
        {
            id: 2,
            label: "What payment methods do you accept?",
            text: "We accept major payment methods including Visa, Mastercard, Apple Pay, and PayPal."
        },
        {
            id: 3,
            label: "How long does delivery take?",
            text: "Delivery time depends on your location and selected shipping method. You will receive tracking information after your order is dispatched."
        },
        {
            id: 4,
            label: "Can I return or exchange a product?",
            text: "Yes! You can request a return or exchange according to our return policy. Please contact our support team for assistance."
        },
        {
            id: 5,
            label: "How can I track my order?",
            text: "Once your order has been shipped, you will receive tracking details so you can follow its delivery progress."
        },
        {
            id: 6,
            label: "How can I contact customer support?",
            text: "You can reach our customer support team through the contact page. We will be happy to assist you."
        }
    ];

    function handleToggle(id) {
        setOpenItems(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    }

    return (
        <section className="my-40">
            <div className="container">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: FAQ Questions */}
                    <div className="flex flex-col gap-5">

                        {faqItems.map((item) => {
                            const isOpen = openItems.includes(item.id);

                            return (
                                <div
                                    key={item.id}
                                    className="border-b border-black1/15 pb-5"
                                >
                                    <button
                                        type="button"
                                        onClick={() => handleToggle(item.id)}
                                        className="w-full flex justify-between items-center gap-5 text-left"
                                    >
                                        <h3 className="text-black1 text-base md:text-lg font-monts font-bold leading-7">
                                            {item.label}
                                        </h3>

                                        <span className="text-orange1 text-2xl shrink-0">
                                            {isOpen
                                                ? <IoIosArrowDown />
                                                : <IoIosArrowForward />
                                            }
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <p className="text-grey1 font-monts leading-7 mt-4">
                                            {item.text}
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                    </div>

                    {/* Right: FAQ Information */}
                    <div className="flex flex-col items-start gap-6">

                        <h2 className="w-85 text-black1 text-3xl md:text-4xl font-pops font-bold leading-11.5 capitalize">
                            Frequently Asked Questions
                        </h2>

                        <p className="w-98 text-grey1 font-monts leading-7.5">
                            Questions that get asked the most by our clients. Get any burning questions?
                        </p>

                        <NavLink
                            to="/contact"
                            className="inline-block bg-orange1 text-white font-monts font-bold py-4 px-8 rounded-lg hover:bg-black1 transition duration-300"
                        >
                            Ask A Question
                        </NavLink>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Faq;
