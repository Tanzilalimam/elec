import { NavLink } from "react-router-dom"
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import Span from "../../common/Span";
import Line from "../../common/Line";

const Topbann = function(){

    return(
        <section className="py-5 border-b border-black1/25">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1">
                            <IoLocationOutline />
                            <address className="text-black1 text-sm font-monts">123 Main Street, Anytown USA</address>
                        </div>
                        <Line></Line>
                        <div className="flex items-center gap-1">
                            <MdOutlinePhone />
                            <Span text='+1 (555) 123-4567'></Span>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        <select name="crrncy" id="" className="text-black1 text-sm font-monts uppercase">
                            <option value="usd" className="text-black1 text-sm font-monts uppercase">usd</option>
                            <option value="usd" className="text-black1 text-sm font-monts uppercase">bdt</option>
                        </select>
                        <Line></Line>
                        <select name="lang" id="" className="text-black1 text-sm font-monts uppercase">
                            <option value="english" className="text-black1 text-sm font-monts uppercase">english</option>
                            <option value="bangla" className="text-black1 text-sm font-monts uppercase">bangla</option>
                        </select>
                        <Line></Line>
                        <NavLink to={'/'} className='flex items-center gap-4'>
                            <FaFacebookF className="text-xl"/>
                            <FaTwitter className="text-xl"/>
                            <FaInstagram className="text-xl"/>
                        </NavLink>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Topbann