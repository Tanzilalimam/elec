// import { useParams } from "react-router-dom";
// import dummyData from "../../../dummy/dummyData";
// import ProGallery from "./components/ProGallery";
// import ProInfo from "./components/ProInfo";
// import ProTabs from "./components/ProTabs";
// import ProReviews from "./components/ProReviews";

// const DynamicPro = function () {
//     const { id } = useParams();

//     const product = dummyData.legacyProducts.find((item) => {
//         return item.id === Number(id);
//     });

//     if (!product) {
//         return (
//             <div className="w-full py-20 text-center">
//                 <h2 className="text-black1 text-3xl font-monts font-bold">
//                     Product Not Found
//                 </h2>

//                 <p className="text-grey1 font-monts mt-3">
//                     Sorry, we couldn't find the product you're looking for.
//                 </p>
//             </div>
//         );
//     }

//     return (
//         <div className="w-full">

//             <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12">

//                 <ProGallery product={product} />

//                 <ProInfo product={product} />

//             </div>

//             {/* Description and Specifications */}
//             <ProTabs product={product} />

//               {/* Customer Reviews */}
//             <ProReviews product={product} />

//         </div>
//     );
// };

// export default DynamicPro;




import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaMinus, FaPlus, FaShoppingCart, FaTruck, FaShieldAlt, FaUndoAlt } from "react-icons/fa";
import dummyData from "../../../dummy/dummyData";
import ProGallery from "./components/ProGallery";
import ProInfo from "./components/ProInfo";
import ProTabs from "./components/ProTabs";

const DynamicPro = function () {
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);

    const product = dummyData.legacyProducts.find((item) => {
        return item.id === Number(id);
    });

    if (!product) {
        return (
            <div className="w-full py-20 text-center">
                <h2 className="text-black1 text-3xl font-monts font-bold">
                    Product Not Found
                </h2>
                <p className="text-grey1 font-monts mt-3">
                    Sorry, we couldn't find the product you're looking for.
                </p>
                <Link to="/product" className="inline-block mt-6 text-orange1 font-monts">
                    Back to Products
                </Link>
            </div>
        );
    }

    const handleQuantity = (type) => {
        if (type === "increase") {
            setQuantity((prev) => prev + 1);
        } else if (type === "decrease" && quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    return (
        <div className="w-full">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-monts mb-8">
                <Link to="/" className="text-grey1 hover:text-orange1">Home</Link>
                <span className="text-grey1">|</span>
                <span className="text-grey1">{product.category}</span>
                <span className="text-grey1">|</span>
                <span className="text-black1">{product.name}</span>
            </div>

            {/* Product Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-7">
                <ProGallery product={product} />
                <ProInfo product={product} />
            </div>

            {/* Purchase and Service Row */}
            <div className="w-full flex flex-col xl:flex-row xl:items-center justify-between gap-7 mt-8">

                {/* Service Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 xl:gap-8">
                    <div className="flex items-center gap-3">
                        <FaTruck className="text-2xl text-black1 shrink-0" />
                        <div>
                            <h4 className="text-black1 text-sm font-monts font-bold">Free Shipping</h4>
                            <p className="text-grey1 text-xs font-monts">Worldwide available</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <FaShieldAlt className="text-2xl text-black1 shrink-0" />
                        <div>
                            <h4 className="text-black1 text-sm font-monts font-bold">100% Guaranteed</h4>
                            <p className="text-grey1 text-xs font-monts">Receive product first</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <FaUndoAlt className="text-2xl text-black1 shrink-0" />
                        <div>
                            <h4 className="text-black1 text-sm font-monts font-bold">Return Available</h4>
                            <p className="text-grey1 text-xs font-monts">See return policy</p>
                        </div>
                    </div>
                </div>

                {/* Quantity and Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-5">
                        <button
                            type="button"
                            onClick={() => handleQuantity("decrease")}
                            disabled={quantity === 1}
                            className="text-black1 disabled:opacity-30"
                            aria-label="Decrease quantity"
                        >
                            <FaMinus size={12} />
                        </button>

                        <span className="text-black1 font-monts font-bold">
                            {quantity}
                        </span>

                        <button
                            type="button"
                            onClick={() => handleQuantity("increase")}
                            className="w-7 h-7 rounded-full bg-[#f5f5f5] flex items-center justify-center text-black1"
                            aria-label="Increase quantity"
                        >
                            <FaPlus size={12} />
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsAdded(true)}
                        className="bg-orange1 text-white text-sm font-monts font-bold px-7 py-3 rounded-md hover:bg-black1 transition"
                    >
                        {isAdded ? "Added to Cart" : "Buy Now"}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsAdded(true)}
                        className="w-10 h-10 border border-orange1/40 text-orange1 rounded-md flex items-center justify-center hover:bg-orange1 hover:text-white transition"
                        aria-label="Add to cart"
                    >
                        <FaShoppingCart />
                    </button>
                </div>
            </div>

            {isAdded && (
                <p className="text-green-600 text-sm font-monts mt-3">
                    {quantity} item(s) of {product.name} selected.
                </p>
            )}

            {/* Product Tabs */}
            <ProTabs product={product} />

        </div>
    );
};

export default DynamicPro;
