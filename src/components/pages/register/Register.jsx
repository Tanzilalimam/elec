// import { BiHide, BiShowAlt } from "react-icons/bi";
// import Btn from "../../../ui/Btn";

// const Register = function(){

//     return(
//         <section className="my-16">
//             <div className="container">
//                 <h2 className="text-black1 text-[56px] text-center font-pops font-bold capitalize">register</h2>
//                 <div className="flex justify-center items-start">
//                     <div className="py-12 px-9 bg-white1 flex flex-col gap-5 rounded-xl">
//                         <label htmlFor="email" className="text-black1 font-monts font-bold text-xl leading-7.5 capitalize">email address</label>
//                         <input type="email" name="email" id="email" className="py-6 px-8 w-full bg-white text-black1 text-xl font-monts rounded-xl outline-0" placeholder="enter email" />
//                         <div className="relative">
//                             <label htmlFor="pass" className="text-black1 font-monts font-bold text-xl leading-7.5 capitalize">password</label>
//                             <input type="password" name="pass" id="pass" className="mt-5 py-6 px-8 w-full bg-white text-black1 text-xl font-monts rounded-xl outline-0" placeholder="enter password"/>
//                             <BiHide className="text-xl absolute bottom-[35%] translate-y-1/2 right-5"/>
//                             <BiShowAlt className="text-xl absolute bottom-[35%] translate-y-1/2 right-5"/>
//                         </div>
//                         <label htmlFor="uName" className="my-2 text-black1 font-monts font-bold text-xl leading-7.5 capitalize">username</label>
//                         <input type="text" name="uName" id="uName" className="py-6 px-8 w-full bg-white text-black1 text-xl font-monts rounded-xl outline-0" placeholder="enter username" />
//                         <Btn text='create account'></Btn>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Register



import { useState } from "react";
import { BiHide, BiShowAlt } from "react-icons/bi";
import {
    FaCheck,
    FaGoogle,
    FaTwitter,
    FaFacebookF,
    FaSyncAlt
} from "react-icons/fa";

const Register = function () {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [captcha, setCaptcha] = useState(false);
    const [newsletter, setNewsletter] = useState(true);
    const [notification, setNotification] = useState(false);
    const [message, setMessage] = useState("");

    const passwordStrength = () => {
        if (!password) return "";

        if (password.length < 6) return "Weak";

        if (
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[0-9]/.test(password) &&
            /[^A-Za-z0-9]/.test(password)
        ) {
            return "Perfect!";
        }

        return "Good";
    };

    const strength = passwordStrength();

    const inputStyle =
        "w-full h-11 px-4 bg-white text-black1 text-sm font-monts rounded-lg outline-none focus:ring-1 focus:ring-orange1";

    const labelStyle =
        "block text-black1 text-sm font-monts font-bold mb-2";

    function handleSubmit(e) {
        e.preventDefault();

        if (!captcha) {
            setMessage("Please complete the CAPTCHA verification.");
            return;
        }

        if (username.trim().length < 3) {
            setMessage("Username must contain at least 3 characters.");
            return;
        }

        if (password.length < 6) {
            setMessage("Password must contain at least 6 characters.");
            return;
        }

        setMessage("Registration form completed successfully!");
    }

    return (
        <section className="my-12">
            <div className="container">

                <h2 className="text-black1 text-3xl md:text-4xl text-center font-pops font-bold capitalize mb-10">
                    Register
                </h2>

                <div className="flex justify-center">

                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-102.5 bg-[#f5f5f5] p-5 md:p-6 rounded-2xl flex flex-col gap-4"
                    >

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className={labelStyle}>
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="enter email"
                                className={inputStyle}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="pass" className={labelStyle}>
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="pass"
                                    id="pass"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    className={`${inputStyle} pr-12`}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black1 text-xl"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <BiShowAlt /> : <BiHide />}
                                </button>
                            </div>

                            <p className="text-xs font-monts mt-2 text-grey1">
                                <span className="font-bold text-black1">
                                    Password Strength:
                                </span>{" "}
                                <span className={
                                    strength === "Perfect!"
                                        ? "text-green-600"
                                        : strength === "Good"
                                            ? "text-orange1"
                                            : "text-red-500"
                                }>
                                    {strength || "Enter a password"}
                                </span>
                            </p>
                        </div>

                        {/* Username */}
                        <div>
                            <label htmlFor="uName" className={labelStyle}>
                                Username
                            </label>

                            <div className="relative">
                                <input
                                    type="text"
                                    name="uName"
                                    id="uName"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="username"
                                    className={`${inputStyle} pr-12`}
                                    required
                                />

                                {username.length >= 3 && (
                                    <FaCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-orange1" />
                                )}
                            </div>
                        </div>

                        {/* CAPTCHA visual placeholder */}
                        <div className="bg-white border border-black1/15 rounded-lg px-4 py-4 flex items-center justify-between">

                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={captcha}
                                    onChange={(e) => setCaptcha(e.target.checked)}
                                    className="w-5 h-5 accent-orange1"
                                />

                                <span className="text-grey1 text-sm font-monts">
                                    I'm not a robot
                                </span>
                            </label>

                            <div className="flex flex-col items-center text-blue-500">
                                <FaSyncAlt className="text-2xl" />
                                <span className="text-[9px] text-grey1">
                                    CAPTCHA
                                </span>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div className="flex items-start gap-3">

                            <button
                                type="button"
                                onClick={() => setNewsletter(!newsletter)}
                                className={`w-10 h-5 shrink-0 rounded-full p-0.5 flex items-center transition ${
                                    newsletter ? "bg-orange1 justify-end" : "bg-gray-300 justify-start"
                                }`}
                                aria-label="Toggle newsletter subscription"
                            >
                                <span className="w-4 h-4 bg-white rounded-full shadow" />
                            </button>

                            <div>
                                <p className="text-black1 text-xs font-monts font-bold">
                                    Subscribe to Newsletter
                                </p>

                                <p className="text-grey1 text-xs font-monts mt-1">
                                    Get monthly new updates via email.
                                </p>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="flex items-start gap-3">

                            <button
                                type="button"
                                onClick={() => setNotification(!notification)}
                                className={`w-10 h-5 shrink-0 rounded-full p-0.5 flex items-center transition ${
                                    notification ? "bg-orange1 justify-end" : "bg-gray-300 justify-start"
                                }`}
                                aria-label="Toggle notifications"
                            >
                                <span className="w-4 h-4 bg-white rounded-full shadow" />
                            </button>

                            <div>
                                <p className="text-black1 text-xs font-monts font-bold">
                                    Receive Notification
                                </p>

                                <p className="text-grey1 text-xs font-monts mt-1">
                                    Get daily notification for promo & new products.
                                </p>
                            </div>
                        </div>

                        {/* Create account */}
                        <button
                            type="submit"
                            className="w-full py-4 bg-orange1 text-white text-sm font-monts font-bold rounded-lg hover:bg-black1 transition mt-2"
                        >
                            Create Account
                        </button>

                        {message && (
                            <p className="text-center text-xs text-orange1 font-monts">
                                {message}
                            </p>
                        )}

                        {/* Sign in */}
                        <p className="text-center text-grey1 text-xs font-monts mt-2">
                            Already have an account?{" "}
                            <a
                                href="/login"
                                className="text-black1 font-bold hover:text-orange1"
                            >
                                Sign In
                            </a>
                        </p>

                        {/* Divider */}
                        <div className="flex items-center gap-3 my-2">
                            <span className="h-px bg-black1/15 flex-1"></span>
                            <span className="text-grey1 text-sm font-monts">
                                or
                            </span>
                            <span className="h-px bg-black1/15 flex-1"></span>
                        </div>

                        {/* Social buttons */}
                        <div className="grid grid-cols-3 gap-4">

                            <button
                                type="button"
                                aria-label="Register with Google"
                                className="h-12 bg-white rounded-lg flex items-center justify-center text-xl text-black1 hover:bg-orange1 hover:text-white transition"
                            >
                                <FaGoogle />
                            </button>

                            <button
                                type="button"
                                aria-label="Register with Twitter"
                                className="h-12 bg-white rounded-lg flex items-center justify-center text-xl text-black1 hover:bg-orange1 hover:text-white transition"
                            >
                                <FaTwitter />
                            </button>

                            <button
                                type="button"
                                aria-label="Register with Facebook"
                                className="h-12 bg-white rounded-lg flex items-center justify-center text-xl text-black1 hover:bg-orange1 hover:text-white transition"
                            >
                                <FaFacebookF />
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </section>
    );
};

export default Register;
