import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import dummyData from "../../../dummy/dummyData";

const Sidebar = function ({
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    onCategoryChange,
    onBrandChange,
    onMinPriceChange,
    onMaxPriceChange,
    onClearFilters,
    products
}) {
    const [openSections, setOpenSections] = useState({
        categories: true,
        brands: true,
        price: true
    });

    const brands = [...new Set(products.map(item => item.brand))];

    function toggleSection(section) {
        setOpenSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    }

    function getBrandCount(brand) {
        return products.filter(item => item.brand === brand).length;
    }

    const categoryCount = selectedCategories.length + selectedBrands.length;

    return (
        <aside className="bg-[#f4f4f4] rounded-[25px] p-7 md:p-10 w-full">

            <div className="flex justify-between items-center mb-8">
                <h2 className="font-monts font-bold text-2xl text-black1">
                    Filters
                </h2>

                <button
                    onClick={onClearFilters}
                    className="text-orange1 text-sm font-monts font-semibold hover:underline"
                >
                    Clear all
                </button>
            </div>

            {/* Categories */}
            <div className="pb-8 border-b border-black1/15">

                <button
                    onClick={() => toggleSection("categories")}
                    className="w-full flex justify-between items-center"
                >
                    <h3 className="text-black1 text-xl font-monts font-bold">
                        Categories
                    </h3>

                    {openSections.categories
                        ? <FaChevronUp className="text-black1 text-sm" />
                        : <FaChevronDown className="text-black1 text-sm" />
                    }
                </button>

                {openSections.categories && (
                    <div className="flex flex-col gap-5 mt-7">
                        {dummyData.catOpt.map(item => (
                            <label
                                key={item.label}
                                className="flex items-center gap-3 cursor-pointer group"
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.includes(item.label)}
                                    onChange={() => onCategoryChange(item.label)}
                                    className="w-4 h-4 accent-orange1 cursor-pointer"
                                />

                                <span className={`font-monts text-sm trans ${
                                    selectedCategories.includes(item.label)
                                        ? "text-orange1 font-semibold"
                                        : "text-black1 group-hover:text-orange1"
                                }`}>
                                    {item.label}
                                </span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Brands */}
            <div className="py-8 border-b border-black1/15">

                <button
                    onClick={() => toggleSection("brands")}
                    className="w-full flex justify-between items-center"
                >
                    <h3 className="text-black1 text-xl font-monts font-bold">
                        Brands
                    </h3>

                    {openSections.brands
                        ? <FaChevronUp className="text-black1 text-sm" />
                        : <FaChevronDown className="text-black1 text-sm" />
                    }
                </button>

                {openSections.brands && (
                    <div className="flex flex-col gap-5 mt-7">
                        {brands.map(brand => (
                            <label
                                key={brand}
                                className="flex items-center justify-between gap-3 cursor-pointer group"
                            >
                                <span className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedBrands.includes(brand)}
                                        onChange={() => onBrandChange(brand)}
                                        className="w-4 h-4 accent-orange1 cursor-pointer"
                                    />

                                    <span className={`font-monts text-sm trans ${
                                        selectedBrands.includes(brand)
                                            ? "text-orange1 font-semibold"
                                            : "text-black1 group-hover:text-orange1"
                                    }`}>
                                        {brand}
                                    </span>
                                </span>

                                <span className="text-grey1 text-sm font-monts">
                                    ({getBrandCount(brand)})
                                </span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Price */}
            <div className="pt-8">

                <button
                    onClick={() => toggleSection("price")}
                    className="w-full flex justify-between items-center"
                >
                    <h3 className="text-black1 text-xl font-monts font-bold">
                        Price
                    </h3>

                    {openSections.price
                        ? <FaChevronUp className="text-black1 text-sm" />
                        : <FaChevronDown className="text-black1 text-sm" />
                    }
                </button>

                {openSections.price && (
                    <div className="mt-7">

                        <div className="grid grid-cols-2 gap-3">

                            <div className="bg-white rounded-md border border-black1/10 px-3 py-4">
                                <span className="block text-grey1 text-xs font-monts mb-2">
                                    Minimum
                                </span>

                                <div className="flex items-center gap-1">
                                    <span className="text-black1 font-monts">$</span>
                                    <input
                                        type="number"
                                        min="0"
                                        max={maxPrice}
                                        value={minPrice}
                                        onChange={e =>
                                            onMinPriceChange(
                                                Math.min(Number(e.target.value), maxPrice)
                                            )
                                        }
                                        className="w-full min-w-0 outline-none text-black1 font-monts font-semibold"
                                    />
                                </div>
                            </div>

                            <div className="bg-white rounded-md border border-black1/10 px-3 py-4">
                                <span className="block text-grey1 text-xs font-monts mb-2">
                                    Maximum
                                </span>

                                <div className="flex items-center gap-1">
                                    <span className="text-black1 font-monts">$</span>
                                    <input
                                        type="number"
                                        min={minPrice}
                                        max="10000"
                                        value={maxPrice}
                                        onChange={e =>
                                            onMaxPriceChange(
                                                Math.max(Number(e.target.value), minPrice)
                                            )
                                        }
                                        className="w-full min-w-0 outline-none text-black1 font-monts font-semibold"
                                    />
                                </div>
                            </div>

                        </div>

                        <div className="mt-7">
                            <input
                                type="range"
                                min="100"
                                max="10000"
                                step="50"
                                value={maxPrice}
                                onChange={e => onMaxPriceChange(Number(e.target.value))}
                                className="w-full accent-orange1 cursor-pointer"
                            />

                            <div className="flex justify-between mt-2 text-xs font-monts text-grey1">
                                <span>$100</span>
                                <span>$10,000</span>
                            </div>
                        </div>

                    </div>
                )}
            </div>

        </aside>
    );
};

export default Sidebar;
