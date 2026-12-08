// import { useState } from "react";
// import { FaExpandAlt, FaTimes } from "react-icons/fa";

// const ProGallery = function ({ product }) {
//     const images = product.images?.length
//         ? product.images
//         : [product.img];

//     const [activeImage, setActiveImage] = useState(images[0]);
//     const [showZoom, setShowZoom] = useState(false);

//     return (
//         <div className="w-full">

//             {/* Main Image */}
//             <div className="relative w-full h-105 bg-[#f4f4f4] rounded-xl flex items-center justify-center">

//                 <img
//                     src={activeImage}
//                     alt={product.name}
//                     className="w-full h-full object-contain p-8"
//                 />

//                 <button
//                     onClick={() => setShowZoom(true)}
//                     className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black1 hover:text-orange1 transition"
//                     aria-label="Enlarge product image"
//                 >
//                     <FaExpandAlt />
//                 </button>

//             </div>

//             {/* Thumbnail Images */}
//             <div className="grid grid-cols-3 gap-5 mt-5">

//                 {images.slice(0, 3).map((image, index) => (
//                     <button
//                         key={index}
//                         onClick={() => setActiveImage(image)}
//                         className={`h-28 bg-[#f4f4f4] rounded-xl overflow-hidden border-2 transition ${
//                             activeImage === image
//                                 ? "border-orange1"
//                                 : "border-transparent"
//                         }`}
//                     >
//                         <img
//                             src={image}
//                             alt={`${product.name} view ${index + 1}`}
//                             className="w-full h-full object-contain p-3"
//                         />
//                     </button>
//                 ))}

//             </div>

//             {/* Zoom Modal */}
//             {showZoom && (
//                 <div
//                     onClick={() => setShowZoom(false)}
//                     className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-5"
//                 >
//                     <button
//                         onClick={() => setShowZoom(false)}
//                         className="absolute top-6 right-6 text-white text-2xl"
//                         aria-label="Close enlarged image"
//                     >
//                         <FaTimes />
//                     </button>

//                     <img
//                         src={activeImage}
//                         alt={product.name}
//                         onClick={(e) => e.stopPropagation()}
//                         className="max-w-full max-h-[85vh] object-contain"
//                     />
//                 </div>
//             )}

//         </div>
//     );
// };

// export default ProGallery;




import { useEffect, useState } from "react";
import { FaExpandAlt, FaTimes } from "react-icons/fa";

const ProGallery = function ({ product }) {
    const images = product.images?.length
        ? product.images
        : [product.img];

    const [activeImage, setActiveImage] = useState(images[0]);
    const [showZoom, setShowZoom] = useState(false);

    useEffect(() => {
        setActiveImage(images[0]);
        setShowZoom(false);
    }, [product.id]);

    return (
        <div className="w-full min-w-0">

            {/* Main Image */}
            <div className="relative w-full h-65 sm:h-80 lg:h-63 xl:h-65 bg-[#d9d9d9] rounded-xl flex items-center justify-center overflow-hidden">
                {activeImage && (
                    <img
                        src={activeImage}
                        alt={product.name}
                        className="w-full h-full object-contain p-6"
                    />
                )}

                <button
                    type="button"
                    onClick={() => setShowZoom(true)}
                    className="absolute top-3 right-3 text-black1 text-xl"
                    aria-label="Enlarge product image"
                >
                    <FaExpandAlt />
                </button>
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-3 mt-4">
                {images.slice(0, 3).map((image, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => setActiveImage(image)}
                        className={`w-11 h-11 sm:w-12 sm:h-12 bg-[#d9d9d9] rounded-md overflow-hidden border ${
                            activeImage === image
                                ? "border-orange1"
                                : "border-transparent"
                        }`}
                    >
                        <img
                            src={image}
                            alt={`${product.name} view ${index + 1}`}
                            className="w-full h-full object-contain p-1"
                        />
                    </button>
                ))}
            </div>

            {/* Zoom */}
            {showZoom && (
                <div
                    onClick={() => setShowZoom(false)}
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-5"
                >
                    <button
                        type="button"
                        onClick={() => setShowZoom(false)}
                        className="absolute top-6 right-6 text-white text-2xl"
                        aria-label="Close enlarged image"
                    >
                        <FaTimes />
                    </button>

                    {activeImage && (
                        <img
                            src={activeImage}
                            alt={product.name}
                            onClick={(e) => e.stopPropagation()}
                            className="max-w-full max-h-[85vh] object-contain"
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default ProGallery;
