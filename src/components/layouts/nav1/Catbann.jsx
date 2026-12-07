import { NavLink } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import dummyData from "../../../dummy/dummyData";

const Catbann = function () {
    const [showCategories, setShowCategories] = useState(false);
    const categoryRef = useRef(null);

    useEffect(() => {
        function handleOutsideClick(e) {
            if (
                categoryRef.current &&
                !categoryRef.current.contains(e.target)
            ) {
                setShowCategories(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    return (
        <section className="py-6 bg-orange1">
            <div className="container">
                <div className="flex justify-between items-center">

                    <div className="flex items-center gap-10">

                        <div className="relative" ref={categoryRef}>
                            <button
                                type="button"
                                onClick={() => setShowCategories((prev) => !prev)}
                                className="flex items-center gap-2.5"
                            >
                                <IoIosMenu className="text-white text-3xl" />

                                <span className="text-white font-monts font-bold capitalize">
                                    all categories
                                </span>
                            </button>

                            {showCategories && (
                                <ul className="w-75 flex flex-col items-start bg-white shadow-lg absolute top-full left-0 z-50">
                                    {dummyData.categories.map((item) => (
                                        <li key={item.id} className="w-full">
                                            <NavLink
                                                to={item.url}
                                                onClick={() => setShowCategories(false)}
                                                className="block w-full py-4 px-6 text-black1 border-b border-black1/10 hover:bg-orange1 hover:text-white transition"
                                            >
                                                {item.label}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="flex items-center gap-8">
                            {dummyData.menuData1.map((item) => (
                                <NavLink
                                    key={item.id}
                                    to={item.url}
                                    className="text-white font-monts font-bold capitalize"
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        {dummyData.menuData2.map((item) => (
                            <NavLink
                                key={item.id}
                                to={item.url}
                                className="text-white font-monts font-bold capitalize"
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Catbann;
