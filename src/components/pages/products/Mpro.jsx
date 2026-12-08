import { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import Proshelf from "./Proshelf";
import Updates from "../home/Updates";
import dummyData from "../../../dummy/dummyData";

const Mpro = function () {
    const products = dummyData.legacyProducts;

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(10000);
    const [sortBy, setSortBy] = useState("featured");
    const [view, setView] = useState("grid");
    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 10;

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (selectedCategories.length > 0) {
            result = result.filter(item =>
                selectedCategories.some(category =>
                    dummyData.catOpt
                        .find(option => option.label === category)
                        ?.categories.includes(item.category)
                )
            );
        }

        if (selectedBrands.length > 0) {
            result = result.filter(item =>
                selectedBrands.includes(item.brand)
            );
        }

        result = result.filter(item =>
            item.price >= minPrice && item.price <= maxPrice
        );

        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                result.sort((a, b) => b.price - a.price);
                break;
            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "rating":
                result.sort((a, b) => b.rating - a.rating);
                break;
            case "popular":
                result.sort((a, b) => b.popularity - a.popularity);
                break;
            default:
                result.sort((a, b) => a.id - b.id);
        }

        return result;
    }, [
        products,
        selectedCategories,
        selectedBrands,
        minPrice,
        maxPrice,
        sortBy
    ]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProducts.length / productsPerPage)
    );

    useEffect(() => {
        setCurrentPage(page => Math.min(page, totalPages));
    }, [totalPages]);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategories, selectedBrands, minPrice, maxPrice, sortBy]);

    const startIndex = (currentPage - 1) * productsPerPage;
    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );

    function handleCategory(category) {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(item => item !== category)
                : [...prev, category]
        );
    }

    function handleBrand(brand) {
        setSelectedBrands(prev =>
            prev.includes(brand)
                ? prev.filter(item => item !== brand)
                : [...prev, brand]
        );
    }

    function clearFilters() {
        setSelectedCategories([]);
        setSelectedBrands([]);
        setMinPrice(0);
        setMaxPrice(10000);
        setCurrentPage(1);
    }

    return (
        <section className="my-16">
            <div className="container px-4">
                <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 items-start">

                    <Sidebar
                        selectedCategories={selectedCategories}
                        selectedBrands={selectedBrands}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onCategoryChange={handleCategory}
                        onBrandChange={handleBrand}
                        onMinPriceChange={setMinPrice}
                        onMaxPriceChange={setMaxPrice}
                        onClearFilters={clearFilters}
                        products={products}
                    />

                    <Proshelf
                        products={currentProducts}
                        totalProducts={filteredProducts.length}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        productsPerPage={productsPerPage}
                        sortBy={sortBy}
                        view={view}
                        onSortChange={setSortBy}
                        onViewChange={setView}
                        onPageChange={setCurrentPage}
                        startIndex={startIndex}
                    />

                </div>
                <Updates></Updates>
            </div>
        </section>
    );
};

export default Mpro;
