import { NavLink } from "react-router-dom";
import { HiMenuAlt4 } from "react-icons/hi";
import dummyData from "../../../dummy/dummyData";

const Catbann = function(){

    return(
        <section className="py-6 bg-orange1">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-2.5">
                            <HiMenuAlt4 className="text-white text-3xl"/>
                            <span className='text-white font-monts font-bold capitalize'>all categories</span>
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