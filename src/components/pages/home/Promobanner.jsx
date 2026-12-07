import { NavLink } from "react-router-dom";
import Img from "../../../ui/Img";
import Btn from "../../../ui/Btn";
import Blaban from '../../../assets/img/blackban.avif'

const Promobanner = function () {
    return (
        <section className="py-15">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Free Shipping Banner */}
                    <div className="relative h-107 rounded-xl overflow-hidden group">

                        <Img
                            src={Blaban}
                            alt="Free shipping promotion"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />

                        <div className="absolute inset-0 bg-black/40">
                            <div className="h-full flex flex-col justify-center items-start gap-10 p-8 md:p-10">

                                <h2 className="lg:w-70 text-white text-3xl md:text-4xl font-monts font-bold capitalize leading-tight">
                                    Free Shipping Everywhere !
                                </h2>

                                <p className="text-white text-sm font-monts leading-6 max-w-85">
                                    Special for orders over $500.00 worldwide. Available throughout May & June 2023.
                                </p>

                                <NavLink to="/products">
                                    <Btn
                                        text="Shop Now"
                                    />
                                </NavLink>

                            </div>
                        </div>
                    </div>

                    {/* Black Friday Banner */}
                    <div className="relative w-[85%] h-107 rounded-xl overflow-hidden group">

                        <Img
                            src={Blaban}
                            alt="Black Friday clearance promotion"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />

                        <div className="absolute inset-0 bg-black/45">
                            <div className="h-full flex flex-col justify-center items-start gap-10 p-8 md:p-10">

                                <h2 className="lg:w-60 text-white text-3xl md:text-4xl font-monts font-bold capitalize leading-11.5">
                                    Black Friday Clearance
                                </h2>

                                <p className="text-white text-sm font-monts leading-6 max-w-85">
                                    Up to 80% promo for all products!
                                </p>

                                <NavLink to="/products">
                                    <Btn
                                        text="Shop Now"
                                    />
                                </NavLink>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Promobanner;