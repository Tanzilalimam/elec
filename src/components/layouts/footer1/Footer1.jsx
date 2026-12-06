import { NavLink } from "react-router-dom";
import Img from "../../../ui/Img"
import Logo from '../../../assets/img/logo.png'
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlinePhone } from "react-icons/md";
import { FaRegEnvelope } from "react-icons/fa";
import Span from "../../common/Span";
import dummyData from "../../../dummy/dummyData";
import Copyright from "../../common/Copyright";

const Footer1 = function(){

    return(
        <section className="my-20">
            <div className="container">
                <div className="py-10 grid grid-cols-5 gap-x-30 border-b border-b-black1/50">
                    <div className="flex flex-col items-start gap-40">
                        <Img src={Logo} alt='logo'></Img>
                        <div className="flex flex-col items-start gap-3">
                            <div className="flex items-center gap-1.5">
                            <MdOutlinePhone />
                            <Span text='+1 (555) 123-4567'></Span>
                            </div>
                            <div className="flex items-center gap-1.5">
                            <FaRegEnvelope />
                            <Span text='information@eshop.com'></Span>
                            </div>
                            <div className="flex items-center gap-1.5">
                            <IoLocationOutline />
                            <address className="w-87.25 text-black1 text-sm font-monts">123 Main Street, Anytown USA</address>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-5">
                        <h4 className="text-black1 text-xl font-pops font-semibold leading-7.5 capitalize">links</h4>
                        <ul className="flex flex-col items-start gap-4">
                            {
                                dummyData.links.map((item)=>{
                                    return(
                                    <NavLink to={item.url}>
                                    <li key={item.id} className="text-black1 font-monts leading-6 capitalize">{item.label}</li>
                                    </NavLink>
                                    )
                                })
                            }
                        </ul>
                    </div>
                    <div className="flex flex-col items-start gap-5">
                        <h4 className="text-black1 text-xl font-pops font-semibold leading-7.5 capitalize">supports</h4>
                        <ul className="flex flex-col items-start gap-4">
                            {
                                dummyData.supports.map((item)=>{
                                    return(
                                    <NavLink to={item.url}>
                                    <li key={item.id} className="text-black1 font-monts leading-6 capitalize">{item.label}</li>
                                    </NavLink>
                                    )
                                })
                            }
                        </ul>
                    </div>
                    <div className="flex flex-col items-start gap-5">
                        <h4 className="text-black1 text-xl font-pops font-semibold leading-7.5 capitalize">categories</h4>
                        <ul className="flex flex-col items-start gap-4">
                            {
                                dummyData.categories.map((item)=>{
                                    return(
                                    <NavLink to={item.url}>
                                    <li key={item.id} className="text-black1 font-monts leading-6 capitalize">{item.label}</li>
                                    </NavLink>
                                    )
                                })
                            }
                        </ul>
                    </div>
                    <div className="flex flex-col items-start gap-20">
                    <div className="flex flex-col items-start gap-5">
                        <h4 className="text-black1 text-xl font-pops font-semibold leading-7.5 capitalize">payments</h4>
                        <div className="flex items-center gap-8">
                        {
                            dummyData.payments.map((item)=>{
                                return(
                                    <NavLink to={item.url}>
                                        <Img src={item.img} alt={item.label} />
                                    </NavLink>
                                )
                            })
                        }
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <h4 className="text-black1 text-xl font-pops font-semibold leading-7.5 capitalize">follow</h4>
                        {
                            dummyData.social.map((item)=>{
                            return(
                            <NavLink to={item.url}>
                            <Span key={item.id} text={item.label}></Span>
                            </NavLink>
                            )
                            })
                        }
                    </div>
                    </div>
                </div>
                <Copyright></Copyright>
            </div>
        </section>
    )
}

export default Footer1