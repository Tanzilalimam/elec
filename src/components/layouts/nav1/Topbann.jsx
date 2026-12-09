
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import Span from "../../common/Span";
import Line from "../../common/Line";

import UK from "../../../assets/img/uk.jpg";
import BD from "../../../assets/img/bd.jpg";

const languages = [
    {
        value: "english",
        label: "English",
        flag: UK,
    },
    {
        value: "bangla",
        label: "Bangla",
        flag: BD,
    },
];

const Topbann = function () {
    const [currency, setCurrency] = useState("usd");
    const [language, setLanguage] = useState("english");
    const [langOpen, setLangOpen] = useState(false);

    const selectedLanguage = languages.find(
        (item) => item.value === language
    );

    return (
        <section className="border-b border-black1/25 py-5">
            <div className="container">
                <div className="flex items-center justify-between">

                    {/* Left side */}
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1">
                            <IoLocationOutline />
                            <address className="not-italic text-sm text-black1 font-monts">
                                123 Main Street, Anytown USA
                            </address>
                        </div>

                        <Line />

                        <div className="flex items-center gap-1">
                            <MdOutlinePhone />
                            <Span text="+1 (555) 123-4567" />
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-5">

                        {/* Currency */}
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="cursor-pointer bg-transparent text-sm uppercase text-black1 outline-none font-monts"
                        >
                            <option value="usd">USD</option>
                            <option value="bdt">BDT</option>
                        </select>

                        <Line />

                        {/* Language dropdown */}
                        <div className="relative">

                            <button
                                type="button"
                                onClick={() => setLangOpen(!langOpen)}
                                aria-expanded={langOpen}
                                className="flex items-center gap-2 text-sm uppercase text-black1 font-monts"
                            >
                                <img
                                    src={selectedLanguage.flag}
                                    alt={selectedLanguage.label}
                                    className="h-4 w-5 rounded-0.5 object-cover"
                                />

                                <span>{selectedLanguage.label}</span>

                                <span className="text-[10px]">
                                    {langOpen ? "▲" : "▼"}
                                </span>
                            </button>

                            {/* Dropdown options */}
                            {langOpen && (
                                <div className="absolute right-0 top-full z-50 mt-3 min-w-33.75 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">

                                    {languages.map((item) => (
                                        <button
                                            key={item.value}
                                            type="button"
                                            onClick={() => {
                                                setLanguage(item.value);
                                                setLangOpen(false);
                                            }}
                                            className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-monts transition-colors hover:bg-gray-100 ${
                                                language === item.value
                                                    ? "bg-gray-50 font-semibold"
                                                    : ""
                                            }`}
                                        >
                                            <img
                                                src={item.flag}
                                                alt=""
                                                className="h-4 w-5 rounded-0.5 object-cover"
                                            />

                                            <span>{item.label}</span>

                                            {language === item.value && (
                                                <span className="ml-auto text-orange1">
                                                    ✓
                                                </span>
                                            )}
                                        </button>
                                    ))}

                                </div>
                            )}
                        </div>

                        <Line />

                        {/* Social links */}
                        <div className="flex items-center gap-4">
                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaFacebookF className="text-xl transition-colors hover:text-orange1" />
                            </a>

                            <a
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaTwitter className="text-xl transition-colors hover:text-orange1" />
                            </a>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaInstagram className="text-xl transition-colors hover:text-orange1" />
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Topbann;
