import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dummyData from "../../../dummy/dummyData";
import {
    FaSearch,
    FaUser,
    FaClock,
    FaChevronLeft,
    FaChevronRight
} from "react-icons/fa";

const Blog = function () {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeTag, setActiveTag] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const blogs = dummyData.blog || [];
    const postsPerPage = 10;

    const categories = [
        "All",
        "Tech News",
        "Product Reviews",
        "How-To Guides",
        "Lifestyle",
        "Emerging Technologies"
    ];

    const tags = [
        "All",
        "Tech",
        "Trends",
        "Innovation",
        "Tips",
        "Gadget",
        "Guide",
        "Gadget Review"
    ];

    function getCategory(title) {
        const text = title.toLowerCase();

        if (
            text.includes("review") ||
            text.includes("best-selling") ||
            text.includes("best laptop") ||
            text.includes("smartwatch")
        ) {
            return "Product Reviews";
        }

        if (
            text.includes("how to") ||
            text.includes("guide") ||
            text.includes("everything you need")
        ) {
            return "How-To Guides";
        }

        if (
            text.includes("future") ||
            text.includes("technology") ||
            text.includes("tech")
        ) {
            return "Tech News";
        }

        if (text.includes("fitness") || text.includes("lifestyle")) {
            return "Lifestyle";
        }

        return "Emerging Technologies";
    }

    function getTag(title) {
        const text = title.toLowerCase();

        if (text.includes("review") || text.includes("best-selling")) {
            return "Gadget Review";
        }

        if (text.includes("guide") || text.includes("how to")) {
            return "Guide";
        }

        if (text.includes("gaming") || text.includes("gadget")) {
            return "Gadget";
        }

        if (text.includes("future") || text.includes("technology")) {
            return "Innovation";
        }

        if (text.includes("smartwatch") || text.includes("2023")) {
            return "Trends";
        }

        if (text.includes("choose") || text.includes("need")) {
            return "Tips";
        }

        return "Tech";
    }

    function formatDate(date) {
        const [day, month, year] = date.split("-");

        const months = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
    }

    const filteredBlogs = useMemo(() => {
        return blogs.filter((item) => {
            const matchesSearch =
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.author.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                activeCategory === "All" ||
                getCategory(item.title) === activeCategory;

            const matchesTag =
                activeTag === "All" ||
                getTag(item.title) === activeTag;

            return matchesSearch && matchesCategory && matchesTag;
        });
    }, [blogs, search, activeCategory, activeTag]);

    const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);

    const startIndex = (currentPage - 1) * postsPerPage;

    const displayedBlogs = filteredBlogs.slice(
        startIndex,
        startIndex + postsPerPage
    );

    const recentPosts = blogs.slice(0, 2);

    function handleCategory(category) {
        setActiveCategory(category);
        setCurrentPage(1);
    }

    function handleTag(tag) {
        setActiveTag(tag);
        setCurrentPage(1);
    }

    function handleSearch(value) {
        setSearch(value);
        setCurrentPage(1);
    }

    function getPageNumbers() {
        const pages = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 3) {
                pages.push("...");
            }

            for (
                let i = Math.max(2, currentPage - 1);
                i <= Math.min(totalPages - 1, currentPage + 1);
                i++
            ) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push("...");
            }

            pages.push(totalPages);
        }

        return pages;
    }

    return (
        <section className="my-12 md:my-16">
            <div className="container">

                {/* Blog Hero */}
                <div className="bg-[#f5f5f5] rounded-xl min-h-64 md:min-h-80 flex flex-col justify-center px-8 md:px-12 mb-12">

                    <h1 className="text-black1 text-3xl md:text-4xl font-monts font-bold">
                        Tech Talk Blog
                    </h1>

                    <div className="flex items-center gap-3 mt-5 text-xs font-monts">
                        <span className="text-grey1">Home</span>
                        <span className="text-grey1">|</span>
                        <span className="text-black1 font-bold">Blog</span>
                    </div>

                </div>

                {/* Blog Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">

                    {/* Sidebar */}
                    <aside className="flex flex-col gap-5">

                        {/* Search */}
                        <div className="bg-orange1 rounded-xl p-5">

                            <h3 className="text-white font-monts font-bold mb-4">
                                Blog Search
                            </h3>

                            <div className="relative">
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    placeholder="Search Article ..."
                                    className="w-full py-3 pl-4 pr-10 bg-white rounded-lg text-black1 text-xs font-monts outline-none"
                                />

                                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-grey1 text-sm" />
                            </div>

                        </div>

                        {/* Categories */}
                        <div className="bg-black1 rounded-xl p-5">

                            <h3 className="text-white font-monts font-bold mb-3">
                                Categories
                            </h3>

                            <div className="flex flex-col">

                                {categories.filter(category => category !== "All").map(category => (
                                    <button
                                        key={category}
                                        onClick={() => handleCategory(category)}
                                        className={`text-left py-3 border-b border-white/10 text-xs font-monts transition ${
                                            activeCategory === category
                                                ? "text-orange1"
                                                : "text-white/70 hover:text-orange1"
                                        }`}
                                    >
                                        {category}
                                    </button>
                                ))}

                                <button
                                    onClick={() => handleCategory("All")}
                                    className={`text-left pt-3 text-xs font-monts transition ${
                                        activeCategory === "All"
                                            ? "text-orange1"
                                            : "text-white/70 hover:text-orange1"
                                    }`}
                                >
                                    Show All
                                </button>

                            </div>
                        </div>

                        {/* Tags */}
                        <div className="bg-[#f5f5f5] rounded-xl p-5">

                            <h3 className="text-black1 font-monts font-bold mb-4">
                                Tags
                            </h3>

                            <div className="flex flex-wrap gap-2">

                                {tags.filter(tag => tag !== "All").map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => handleTag(tag)}
                                        className={`px-3 py-2 text-xs font-monts rounded transition ${
                                            activeTag === tag
                                                ? "bg-orange1 text-white"
                                                : "bg-white text-grey1 hover:bg-orange1 hover:text-white"
                                        }`}
                                    >
                                        {tag}
                                    </button>
                                ))}

                                <button
                                    onClick={() => handleTag("All")}
                                    className={`px-3 py-2 text-xs font-monts rounded transition ${
                                        activeTag === "All"
                                            ? "bg-orange1 text-white"
                                            : "bg-white text-grey1 hover:bg-orange1 hover:text-white"
                                    }`}
                                >
                                    All
                                </button>

                            </div>
                        </div>

                        {/* Recent Posts */}
                        <div>

                            <h3 className="text-black1 font-monts font-bold border-b-2 border-orange1 w-fit pb-2 mb-5">
                                Recent Posts
                            </h3>

                            <div className="flex flex-col gap-5">

                                {recentPosts.map(post => (
                                      <Link
                                        to={`/blog/${post.id}`}
                                        key={post.id}
                                        className="group block"
                                    >

                                        <h4 className="text-black1 text-sm font-monts font-bold leading-5 mt-3 transition-colors group-hover:text-orange1">
                                            {post.title}
                                        </h4>

                                        <p className="text-grey1 text-xs font-monts mt-2">
                                            {formatDate(post.published)}
                                        </p>

                                    </Link>
                                ))}

                            </div>
                        </div>

                    </aside>

                    {/* Blog Cards */}
                    <div className="min-w-0">

                        {displayedBlogs.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                
{displayedBlogs.map(post => (
    <Link
        to={`/blog/${post.id}`}
        key={post.id}
        className="group block cursor-pointer"
    >
        <article>

            {/* Blog Image */}
            <div className="relative h-48 md:h-52 rounded-xl overflow-hidden">
                <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute top-3 left-3 bg-orange1 text-white text-xs font-monts font-semibold px-3 py-2 rounded-md">
                    {getTag(post.title)}
                </span>
            </div>

            {/* Blog Content */}
            <div className="pt-4">

                <h3 className="text-black1 text-base font-monts font-bold leading-6 group-hover:text-orange1 transition">
                    {post.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">

                    <span className="flex items-center gap-2 text-grey1 text-xs font-monts">
                        <FaUser />
                        {post.author}
                    </span>

                    <span className="flex items-center gap-2 text-grey1 text-xs font-monts">
                        <FaClock />
                        {formatDate(post.published)}
                    </span>

                </div>

            </div>

        </article>
    </Link>
))}


                            </div>
                        ) : (
                            <div className="bg-[#f5f5f5] rounded-xl py-20 text-center">

                                <h3 className="text-black1 text-xl font-monts font-bold">
                                    No articles found
                                </h3>

                                <p className="text-grey1 text-sm font-monts mt-3">
                                    Try another search or category.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setActiveCategory("All");
                                        setActiveTag("All");
                                        setCurrentPage(1);
                                    }}
                                    className="mt-5 bg-orange1 text-white px-6 py-3 rounded-lg text-sm font-monts font-bold"
                                >
                                    Clear Filters
                                </button>

                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex flex-wrap justify-center items-center gap-3 mt-12">

                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                    className="w-9 h-9 flex items-center justify-center text-black1 hover:text-orange1 disabled:opacity-30"
                                    aria-label="Previous page"
                                >
                                    <FaChevronLeft />
                                </button>

                                {getPageNumbers().map((page, index) => (
                                    page === "..." ? (
                                        <span
                                            key={`dots-${index}`}
                                            className="text-black1 px-2"
                                        >
                                            ...
                                        </span>
                                    ) : (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-9 h-9 rounded-md text-sm font-monts font-bold transition ${
                                                currentPage === page
                                                    ? "bg-orange1 text-white"
                                                    : "text-black1 hover:bg-orange1 hover:text-white"
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    )
                                ))}

                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                    disabled={currentPage === totalPages}
                                    className="w-9 h-9 flex items-center justify-center text-black1 hover:text-orange1 disabled:opacity-30"
                                    aria-label="Next page"
                                >
                                    <FaChevronRight />
                                </button>

                            </div>
                        )}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Blog;
