
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaBoxOpen,
    FaWallet,
    FaShoppingCart,
    FaHome,
    FaUserCircle,
    FaSignOutAlt,
    FaEye,
    FaEyeSlash,
    FaEdit,
    FaMapMarkerAlt,
    FaTruck
} from "react-icons/fa";

const Account = function () {
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("Account Details");
    const [showPassword, setShowPassword] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState("");

    const [profile, setProfile] = useState({
        firstName: "Amelia Robert",
        lastName: "Watson",
        email: "amelia.watson@eshop.com",
        password: "password123"
    });

    const menuItems = [
        { name: "Orders", icon: <FaBoxOpen /> },
        { name: "Wallet", icon: <FaWallet /> },
        { name: "Cart", icon: <FaShoppingCart /> },
        { name: "Address", icon: <FaHome /> },
        { name: "Account Details", icon: <FaUserCircle /> }
    ];

    function handleProfileChange(e) {
        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSave(e) {
        e.preventDefault();
        setIsEditing(false);
        setMessage("Your profile details have been updated.");
    }

    function handleLogout() {
        setMessage("You have been logged out.");
    }

    const inputStyle =
        "w-full h-13 px-5 border border-black1/20 rounded-lg outline-none text-sm font-monts text-black1 focus:border-orange1 transition disabled:bg-white disabled:text-grey1";

    const labelStyle =
        "block text-black1 text-sm font-monts font-bold mb-3";

    return (
        <section className="my-10 md:my-16">
            <div className="container">

                <div className="grid grid-cols-1 lg:grid-cols-[238px_1fr] gap-8">

                    {/* Sidebar */}
                    <aside className="border border-black1/20 rounded-2xl p-6 h-fit">

                        {/* Profile */}
                        <div className="flex flex-col items-center text-center border-b border-black1/15 pb-6">

                            <div className="w-40 h-40 rounded-full bg-white1 flex items-center justify-center">
                                <FaUserCircle className="text-white1 text-8xl opacity-0" />
                            </div>

                            <h3 className="text-black1 text-base font-monts font-bold mt-5">
                                {profile.firstName} {profile.lastName}
                            </h3>

                            <p className="text-grey1 text-xs font-monts mt-2 break-all">
                                {profile.email}
                            </p>

                        </div>

                        {/* Navigation */}
                        <nav className="flex flex-col gap-1 mt-5">

                            {menuItems.map(item => (
                                <button
                                    key={item.name}
                                    type="button"
                                    onClick={() => {
                                        setActiveTab(item.name);
                                        setMessage("");
                                        setIsEditing(false);

                                        if (item.name === "Cart") {
                                            navigate("/cart");
                                        }
                                    }}
                                    className={`flex items-center gap-3 py-2 text-left text-sm font-monts font-semibold transition ${
                                        activeTab === item.name
                                            ? "text-orange1"
                                            : "text-black1 hover:text-orange1"
                                    }`}
                                >
                                    <span className="text-lg">
                                        {item.icon}
                                    </span>

                                    {item.name}
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex items-center gap-3 py-2 text-left text-sm font-monts font-semibold text-black1 hover:text-orange1 transition"
                            >
                                <FaSignOutAlt className="text-lg" />
                                Log Out
                            </button>

                        </nav>

                        {message && activeTab !== "Account Details" && (
                            <p className="text-xs text-orange1 font-monts mt-4">
                                {message}
                            </p>
                        )}

                    </aside>

                    {/* Main content */}
                    <main className="min-w-0">

                        {/* Dashboard cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">

                            <button
                                type="button"
                                onClick={() => {
                                    setActiveTab("Orders");
                                    setMessage("");
                                }}
                                className="bg-[#f5f5f5] rounded-2xl p-7 min-h-36 text-left hover:bg-[#eeeeee] transition"
                            >
                                <h3 className="text-black1 text-xl md:text-2xl font-monts font-bold leading-7">
                                    Order
                                    <br />
                                    Tracking
                                </h3>

                                <p className="text-grey1 text-sm font-monts mt-3">
                                    See your order history.
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setActiveTab("Address");
                                    setMessage("");
                                }}
                                className="bg-[#f5f5f5] rounded-2xl p-7 min-h-36 text-left hover:bg-[#eeeeee] transition"
                            >
                                <h3 className="text-black1 text-xl md:text-2xl font-monts font-bold leading-7">
                                    Billing
                                    <br />
                                    Address
                                </h3>

                                <p className="text-grey1 text-sm font-monts mt-3">
                                    Set your billing address.
                                </p>
                            </button>

                        </div>

                        {/* Account Details */}
                        {activeTab === "Account Details" && (
                            <div>
                                <h2 className="text-black1 text-2xl font-monts font-bold border-b-2 border-orange1 w-fit pb-2 mb-7">
                                    Account Details
                                </h2>

                                <form onSubmit={handleSave}>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                        <div>
                                            <label className={labelStyle}>
                                                First Name
                                            </label>

                                            <input
                                                type="text"
                                                name="firstName"
                                                value={profile.firstName}
                                                onChange={handleProfileChange}
                                                disabled={!isEditing}
                                                className={inputStyle}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className={labelStyle}>
                                                Last Name
                                            </label>

                                            <input
                                                type="text"
                                                name="lastName"
                                                value={profile.lastName}
                                                onChange={handleProfileChange}
                                                disabled={!isEditing}
                                                className={inputStyle}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className={labelStyle}>
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                value={profile.email}
                                                onChange={handleProfileChange}
                                                disabled={!isEditing}
                                                className={inputStyle}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className={labelStyle}>
                                                Password
                                            </label>

                                            <div className="relative">
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    name="password"
                                                    value={profile.password}
                                                    onChange={handleProfileChange}
                                                    disabled={!isEditing}
                                                    className={`${inputStyle} pr-12`}
                                                    required
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black1"
                                                >
                                                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                                                </button>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="mt-6 flex flex-wrap items-center gap-4">

                                        <button
                                            type={isEditing ? "submit" : "button"}
                                            onClick={!isEditing ? () => {
                                                setIsEditing(true);
                                                setMessage("");
                                            } : undefined}
                                            className="py-3 px-7 bg-orange1 text-white text-sm font-monts font-bold rounded-lg hover:bg-black1 transition"
                                        >
                                            {isEditing ? "Save Changes" : "Edit Profile"}
                                        </button>

                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => setIsEditing(false)}
                                                className="py-3 px-7 border border-black1/20 text-black1 text-sm font-monts font-bold rounded-lg hover:bg-gray-100 transition"
                                            >
                                                Cancel
                                            </button>
                                        )}

                                    </div>

                                    {message && (
                                        <p className="text-green-600 text-sm font-monts mt-4">
                                            {message}
                                        </p>
                                    )}

                                </form>
                            </div>
                        )}

                        {/* Orders */}
                        {activeTab === "Orders" && (
                            <div>
                                <h2 className="text-black1 text-2xl font-monts font-bold border-b-2 border-orange1 w-fit pb-2 mb-7">
                                    My Orders
                                </h2>

                                <div className="bg-[#f5f5f5] rounded-xl p-7 text-center">
                                    <FaTruck className="text-4xl text-orange1 mx-auto mb-4" />

                                    <h3 className="text-black1 font-monts font-bold text-lg">
                                        Your Order History
                                    </h3>

                                    <p className="text-grey1 font-monts text-sm mt-2">
                                        Your placed orders will appear here.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Wallet */}
                        {activeTab === "Wallet" && (
                            <div>
                                <h2 className="text-black1 text-2xl font-monts font-bold border-b-2 border-orange1 w-fit pb-2 mb-7">
                                    My Wallet
                                </h2>

                                <div className="bg-[#f5f5f5] rounded-xl p-8">
                                    <FaWallet className="text-3xl text-orange1 mb-4" />

                                    <p className="text-grey1 text-sm font-monts">
                                        Available Balance
                                    </p>

                                    <h3 className="text-black1 text-3xl font-monts font-bold mt-2">
                                        $0.00
                                    </h3>

                                    <p className="text-grey1 text-sm font-monts mt-4">
                                        Your wallet transactions will appear here.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Address */}
                        {activeTab === "Address" && (
                            <div>
                                <h2 className="text-black1 text-2xl font-monts font-bold border-b-2 border-orange1 w-fit pb-2 mb-7">
                                    Billing Address
                                </h2>

                                <div className="bg-[#f5f5f5] rounded-xl p-7">
                                    <FaMapMarkerAlt className="text-3xl text-orange1 mb-4" />

                                    <h3 className="text-black1 font-monts font-bold text-lg">
                                        Your Billing Address
                                    </h3>

                                    <p className="text-grey1 font-monts text-sm mt-3">
                                        No billing address has been saved yet.
                                    </p>

                                    <Link
                                        to="/cart/checkout"
                                        className="inline-block mt-5 py-3 px-6 bg-orange1 text-white text-sm font-monts font-bold rounded-lg hover:bg-black1 transition"
                                    >
                                        Add Billing Address
                                    </Link>
                                </div>
                            </div>
                        )}

                    </main>
                </div>
            </div>
        </section>
    );
};

export default Account;
