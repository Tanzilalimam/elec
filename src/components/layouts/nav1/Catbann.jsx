import { NavLink } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";

import dummyData from "../../../dummy/dummyData";

const Catbann = function(){

    return(
        <section className="py-6 bg-orange1">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-10">
                        <div className=" group flex flex-col items-start gap-3 relative">
                        <div className="flex items-center gap-2.5">
                            <IoIosMenu className="text-white text-3xl"/>
                            <span className='text-white font-monts font-bold capitalize'>all categories</span>
                        </div>
                        <ul className="w-0 opacity-0 flex flex-col items-start gap-5 absolute top-10 left-0 trans group-hover:w-75 group-hover:opacity-100">
                            {
                                [0,1,2].map(()=>{
                                    return(
                                        <li className="pt-4 px-6 bg-white text-black1 border-b border-b-black1/25capitalize cursor-pointer">many categories1</li>
                                    )
                                })
                            }
                        </ul>
                        </div>
                        <div className="flex items-center gap-8">
                            {
                                dummyData.menuData1.map((item)=>{
                                    return(
                                        <NavLink to={item.url}>
                                            <span key={item.id} className='text-white font-monts font-bold capitalize'>{item.label}</span>
                                        </NavLink>
                                    )
                                })
                            }
                        </div>
                    </div>
                    <div className="flex items-center gap-8">
                        {
                            dummyData.menuData2.map((item)=>{
                                return(
                                    <NavLink to={item.url}>
                                        <span key={item.id} className='text-white font-monts font-bold capitalize'>{item.label}</span>
                                    </NavLink>
                                )
                            })
                        }
                   </div>
                </div>
            </div>
        </section>
    )
}

export default Catbann