// import { useState } from "react";
// import {
//     FaHeart,
//     FaShoppingCart,
//     FaMinus,
//     FaPlus
// } from "react-icons/fa";

// const ProInfo = function ({ product }) {
//     const [quantity, setQuantity] = useState(1);
//     const [isWishlisted, setIsWishlisted] = useState(false);
//     const [isAdded, setIsAdded] = useState(false);

//     const handleQuantity = (type) => {
//         if (type === "increase") {
//             setQuantity((prev) => prev + 1);
//         } else if (type === "decrease" && quantity > 1) {
//             setQuantity((prev) => prev - 1);
//         }
//     };

//     return (
//         <div className="flex flex-col items-start w-full">

//             {/* Category */}
//             <span className="text-orange1 text-sm font-monts font-semibold uppercase tracking-widest">
//                 {product.category}
//             </span>

//             {/* Product Name */}
//             <h1 className="text-black1 text-3xl md:text-4xl font-monts font-bold mt-4">
//                 {product.name}
//             </h1>

//             {/* Brand */}
//             <p className="text-grey1 text-base font-monts mt-3">
//                 Brand: {product.brand}
//             </p>

//             {/* Rating */}
//             <div className="flex items-center gap-3 mt-5">
//                 <div className="flex gap-1 text-yellow1">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                         <span key={star}>
//                             {star <= product.rating ? "★" : "☆"}
//                         </span>
//                     ))}
//                 </div>

//                 <span className="text-grey1 text-sm font-monts">
//                     {product.reviews} Reviews
//                 </span>
//             </div>

//             {/* Price */}
//             <div className="flex items-center flex-wrap gap-4 mt-7">

//                 <span className="text-black1 text-3xl font-monts font-bold">
//                     ${product.price.toLocaleString("en-US", {
//                         minimumFractionDigits: 2,
//                         maximumFractionDigits: 2
//                     })}
//                 </span>

//                 {product.oldPrice > product.price && (
//                     <span className="text-grey1 text-lg font-monts line-through">
//                         ${product.oldPrice.toLocaleString("en-US", {
//                             minimumFractionDigits: 2,
//                             maximumFractionDigits: 2
//                         })}
//                     </span>
//                 )}

//                 {product.discount > 0 && (
//                     <span className="bg-orange1 text-white text-sm font-monts font-bold px-3 py-2 rounded">
//                         {product.discount}% OFF
//                     </span>
//                 )}

//             </div>

//             {/* Short Description */}
//             <p className="text-grey1 text-base font-monts leading-7 mt-7">
//                 {product.description}
//             </p>

//             {/* Quantity and Cart */}
//             <div className="flex flex-wrap items-center gap-4 mt-8">

//                 <div className="flex items-center border border-black1/20 rounded-lg overflow-hidden">

//                     <button
//                         type="button"
//                         onClick={() => handleQuantity("decrease")}
//                         disabled={quantity === 1}
//                         className="w-11 h-12 flex items-center justify-center text-black1 hover:text-orange1 disabled:opacity-40"
//                         aria-label="Decrease quantity"
//                     >
//                         <FaMinus size={12} />
//                     </button>

//                     <span className="w-12 text-center text-black1 font-monts font-semibold">
//                         {quantity}
//                     </span>

//                     <button
//                         type="button"
//                         onClick={() => handleQuantity("increase")}
//                         className="w-11 h-12 flex items-center justify-center text-black1 hover:text-orange1"
//                         aria-label="Increase quantity"
//                     >
//                         <FaPlus size={12} />
//                     </button>

//                 </div>

//                 <button
//                     type="button"
//                     onClick={() => setIsAdded(true)}
//                     className="h-12 px-7 bg-orange1 text-white font-monts font-bold rounded-lg flex items-center justify-center gap-3 hover:bg-black1 transition"
//                 >
//                     <FaShoppingCart />
//                     {isAdded ? "Added to Cart" : "Add to Cart"}
//                 </button>

//                 {/* Wishlist */}
//                 <button
//                     type="button"
//                     onClick={() => setIsWishlisted((prev) => !prev)}
//                     className={`w-12 h-12 rounded-lg border flex items-center justify-center transition ${
//                         isWishlisted
//                             ? "border-orange1 text-orange1"
//                             : "border-black1/20 text-black1 hover:text-orange1"
//                     }`}
//                     aria-label="Toggle wishlist"
//                 >
//                     <FaHeart />
//                 </button>

//             </div>

//             {/* Quantity Feedback */}
//             {isAdded && (
//                 <p className="text-green-600 text-sm font-monts mt-3">
//                     {quantity} item(s) selected.
//                 </p>
//             )}

//         </div>
//     );
// };

// export default ProInfo;




import { useState } from "react";

const ProInfo = function ({ product }) {
    const [selectedVariant, setSelectedVariant] = useState("Space Gray");

    const specifications = product.specifications || [];

    const getSpec = (label, fallback) => {
        const found = specifications.find((spec) =>
            spec.label.toLowerCase() === label.toLowerCase()
        );

        return found ? found.value : fallback;
    };

    const variants = ["Off White", "Space Gray", "Jet Black", "Cinnamon Red"];

    return (
        <div className="flex flex-col items-start w-full">

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5 text-yellow1 text-lg">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star}>
                            {star <= product.rating ? "★" : "☆"}
                        </span>
                    ))}
                </div>

                <span className="text-grey1 text-xs font-monts">
                    ({product.reviews})
                </span>
            </div>

            {/* Product Name */}
            <h1 className="text-black1 text-2xl md:text-3xl font-monts font-bold leading-tight">
                {product.name}
            </h1>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
                <span className="text-orange1 text-3xl md:text-4xl font-monts font-bold">
                    ${product.price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </span>

                {product.oldPrice > product.price && (
                    <span className="text-grey1 text-xs font-monts line-through">
                        ${product.oldPrice.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </span>
                )}
            </div>

            {/* Product Details */}
            <div className="w-full flex flex-col gap-3 mt-6">

                <div className="grid grid-cols-[70px_1fr] gap-2 text-sm font-monts">
                    <span className="text-black1 font-semibold">Brand</span>
                    <span className="text-grey1">{product.brand}</span>
                </div>

                <div className="grid grid-cols-[70px_1fr] gap-2 text-sm font-monts">
                    <span className="text-black1 font-semibold">Size</span>
                    <span className="text-grey1">{getSpec("Size", "Not specified")}</span>
                </div>

                <div className="grid grid-cols-[70px_1fr] gap-2 text-sm font-monts">
                    <span className="text-black1 font-semibold">Weight</span>
                    <span className="text-grey1">{getSpec("Weight", "Not specified")}</span>
                </div>

                <div className="grid grid-cols-[70px_1fr] gap-2 text-sm font-monts">
                    <span className="text-black1 font-semibold">Delivery</span>
                    <span className="text-grey1">Worldwide</span>
                </div>
            </div>

            {/* Variants */}
            <div className="w-full mt-4">
                <div className="grid grid-cols-[70px_1fr] gap-2">
                    <span className="text-black1 text-sm font-monts font-semibold pt-2">
                        Variant
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                        {variants.map((variant) => (
                            <button
                                key={variant}
                                type="button"
                                onClick={() => setSelectedVariant(variant)}
                                className={`px-3 py-2 border rounded text-xs font-monts transition ${
                                    selectedVariant === variant
                                        ? "border-orange1 text-orange1"
                                        : "border-black1/20 text-black1 hover:border-orange1"
                                }`}
                            >
                                {variant}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ProInfo;
