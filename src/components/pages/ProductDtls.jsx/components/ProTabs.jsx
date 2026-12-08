// import { useState } from "react";

// const ProTabs = function ({ product }) {
//     const [activeTab, setActiveTab] = useState("description");

//     return (
//         <div className="w-full mt-16">

//             {/* Tabs */}
//             <div className="flex flex-wrap gap-8 border-b border-black1/10">

//                 <button
//                     onClick={() => setActiveTab("description")}
//                     className={`pb-4 text-lg font-monts font-bold transition ${
//                         activeTab === "description"
//                             ? "text-orange1 border-b-2 border-orange1"
//                             : "text-grey1"
//                     }`}
//                 >
//                     Description
//                 </button>

//                 <button
//                     onClick={() => setActiveTab("specifications")}
//                     className={`pb-4 text-lg font-monts font-bold transition ${
//                         activeTab === "specifications"
//                             ? "text-orange1 border-b-2 border-orange1"
//                             : "text-grey1"
//                     }`}
//                 >
//                     Specifications
//                 </button>

//             </div>

//             {/* Tab Content */}
//             <div className="py-8">

//                 {activeTab === "description" && (
//                     <div>
//                         <h3 className="text-black1 text-2xl font-monts font-bold mb-4">
//                             Product Description
//                         </h3>

//                         <p className="text-grey1 font-monts leading-8">
//                             {product.description || "No description available."}
//                         </p>
//                     </div>
//                 )}

//                 {activeTab === "specifications" && (
//                     <div>
//                         <h3 className="text-black1 text-2xl font-monts font-bold mb-5">
//                             Technical Specifications
//                         </h3>

//                         <div className="flex flex-col border-t border-black1/10">
//                             {product.specifications?.length > 0 ? (
//                                 product.specifications.map((spec, index) => (
//                                     <div
//                                         key={index}
//                                         className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 border-b border-black1/10"
//                                     >
//                                         <span className="text-black1 font-monts font-semibold">
//                                             {spec.label}
//                                         </span>

//                                         <span className="text-grey1 font-monts">
//                                             {spec.value}
//                                         </span>
//                                     </div>
//                                 ))
//                             ) : (
//                                 <p className="text-grey1 font-monts py-5">
//                                     No specifications available.
//                                 </p>
//                             )}
//                         </div>
//                     </div>
//                 )}

//             </div>
//         </div>
//     );
// };

// export default ProTabs;




import { useState } from "react";
import ProReviews from "./ProReviews";

const ProTabs = function ({ product }) {
    const [activeTab, setActiveTab] = useState("specification");

    const specifications = product.specifications || [];
    const middle = Math.ceil(specifications.length / 2);

    const leftSpecs = specifications.slice(0, middle);
    const rightSpecs = specifications.slice(middle);

    const tabs = [
        { id: "description", label: "Description" },
        { id: "specification", label: "Specification" },
        { id: "return", label: "Return" },
        { id: "reviews", label: "Reviews" }
    ];

    return (
        <section className="w-full mt-12 md:mt-16">

            {/* Tab Navigation */}
            <div className="flex items-center gap-7 md:gap-9 border-b border-black1/10 overflow-x-auto">

                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative pb-3 text-sm md:text-base font-monts whitespace-nowrap transition ${
                            activeTab === tab.id
                                ? "text-black1 font-bold"
                                : "text-grey1 hover:text-black1"
                        }`}
                    >
                        {tab.label}

                        {activeTab === tab.id && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange1" />
                        )}
                    </button>
                ))}

            </div>

            {/* Description */}
            {activeTab === "description" && (
                <div className="py-7">
                    <p className="text-grey1 text-sm font-monts leading-7">
                        {product.description || "No description available for this product."}
                    </p>
                </div>
            )}

            {/* Specifications */}
            {activeTab === "specification" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 py-7">

                    {[leftSpecs, rightSpecs].map((column, columnIndex) => (
                        <div key={columnIndex} className="flex flex-col">
                            {column.map((spec, index) => (
                                <div
                                    key={`${spec.label}-${index}`}
                                    className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-4 py-3"
                                >
                                    <span className="text-black1 text-sm font-monts font-semibold">
                                        {spec.label}
                                    </span>

                                    <span className="text-grey1 text-sm font-monts leading-6">
                                        {spec.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}

                    {specifications.length === 0 && (
                        <p className="text-grey1 text-sm font-monts py-4">
                            No specifications available.
                        </p>
                    )}

                </div>
            )}

            {/* Return */}
            {activeTab === "return" && (
                <div className="py-7">
                    <h3 className="text-black1 text-lg font-monts font-bold mb-3">
                        Return Information
                    </h3>

                    <p className="text-grey1 text-sm font-monts leading-7">
                        {product.returnPolicy || "Return information is not available for this product. Please contact our support team for assistance."}
                    </p>
                </div>
            )}

            {/* Reviews */}
            {activeTab === "reviews" && (
                <div className="py-7">
                    <ProReviews product={product} />
                </div>
            )}

        </section>
    );
};

export default ProTabs;
