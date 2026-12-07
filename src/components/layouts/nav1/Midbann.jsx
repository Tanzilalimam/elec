// import { NavLink } from "react-router-dom";
// import Img from "../../../ui/Img";
// import Span from "../../common/Span";
// import Line from "../../common/Line";
// import Logo from '../../../assets/img/logo.png'
// import { IoIosSearch } from "react-icons/io";
// import { FaOpencart, FaRegUser } from "react-icons/fa";



// const Midbann = function(){

//     return(
//         <section className="py-8">
//             <div className="container">
//                 <div className="flex justify-between items-center">
//                 <NavLink to='/'>
//                   <Img src={Logo} alt='logo'></Img>                    
//                 </NavLink>
//                   <div className="flex items-center gap-10">
//                     <div className="relative">
//                     <input type="search" name="search" placeholder="search products..." className="max-w-83 py-4 px-6 text-black1 text-sm font-monts border border-black1/50 rounded-xl capitalize outline-0"/>
//                     <IoIosSearch className="text-black1/50 text-2xl absolute top-1/2 -translate-y-1/2 right-0 -translate-x-1/2 cursor-pointer"/>
//                     </div>
//                     <div className="flex items-center gap-5 relative">
//                         <FaOpencart className="text-3xl"/>
//                             <span className="w-1.25 h-1.25 rounded-full bg-red-600 absolute top-1 left-[20%]"></span>
//                         <div className="flex flex-col items-start gap-1">
//                             <Span text='Cart'></Span>
//                             <span className='text-black1 font-monts font-bold'>$ 150,000</span>
//                         </div>
//                     </div>
//                     <Line></Line>
//                     <div className="flex items-center gap-5 relative">
//                         <FaRegUser className="text-3xl"/>
//                         <div className="flex flex-col items-start gap-1">
//                             <Span text='User'></Span>
//                             <span className='text-black1 font-monts font-bold'>Account</span>
//                         </div>
//                     </div>
//                   </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Midbann


import { useState } from "react";
import { NavLink } from "react-router-dom";
import Img from "../../../ui/Img";
import Span from "../../common/Span";
import Line from "../../common/Line";
import Logo from "../../../assets/img/logo.png";
import { IoIosSearch } from "react-icons/io";
import { FaOpencart, FaRegUser } from "react-icons/fa";

const Midbann = function () {
    const [search, setSearch] = useState("");

    function handleSearch(e) {
        e.preventDefault();

        if (!search.trim()) return;

        console.log("Search product:", search);
    }

    return (
        <section className="py-8">
            <div className="container">
                <div className="flex justify-between items-center">
                    <NavLink to="/">
                        <Img src={Logo} alt="logo" />
                    </NavLink>

                    <div className="flex items-center gap-10">
                        <form onSubmit={handleSearch} className="relative">
                            <input
                                type="search"
                                name="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="search products..."
                                className="w-83 py-4 px-6 text-black1 text-sm font-monts border border-black1/50 rounded-xl capitalize outline-0"
                            />

                            <button type="submit">
                                <IoIosSearch className="text-black1/50 text-2xl absolute top-1/2 -translate-y-1/2 right-0 -translate-x-1/2 cursor-pointer" />
                            </button>
                        </form>

                        <NavLink to="/cart" className="flex items-center gap-5 relative">
                            <FaOpencart className="text-3xl" />

                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 absolute top-1 left-[20%]"></span>

                            <div className="flex flex-col items-start gap-1">
                                <Span text="Cart" />
                                <span className="text-black1 font-monts font-bold">
                                    $ 150,000
                                </span>
                            </div>
                        </NavLink>

                        <Line />

                        <NavLink to="/account" className="flex items-center gap-5">
                            <FaRegUser className="text-3xl" />

                            <div className="flex flex-col items-start gap-1">
                                <Span text="User" />
                                <span className="text-black1 font-monts font-bold">
                                    Account
                                </span>
                            </div>
                        </NavLink>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Midbann;
