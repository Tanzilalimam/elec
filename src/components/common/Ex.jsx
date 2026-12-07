import Img from "../../ui/Img"
import Span from "./Span"
import H4 from "../../ui/headers/H4"
import { IoStarSharp } from "react-icons/io5";
import dummyData from "../../dummy/dummyData";

import SliderComponent from 'react-slick';
let Slider = SliderComponent.default || SliderComponent;

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Shelf = function () {

    const Settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: true,
        autoplay: false,
    }

    return (
        <div className="shelf-slider">
            <Slider {...Settings}>
                {
                    dummyData.products.map((item) => {
                        return (
                            <div key={item.id} className="px-2">
                                <div className="p-6 flex flex-col items-start gap-4 rounded-xl border border-transparent hover:border-black1/25">

                                    <Img
                                        src={item.img}
                                        alt="pic"
                                        className="w-full h-53.5 bg-white object-contain"
                                    />

                                    <Span className="uppercase" text={item.pName} />

                                    <H4 text={item.title} />

                                    <div className="flex items-center gap-1">
                                        {
                                        [0, 1, 2, 3, 4].map((index) => {
                                            return (
                                                <IoStarSharp
                                                    key={index}
                                                    className="text-yellow1 text-xl"
                                                />
                                            )
                                        })
                                        }
                                        <Span text="(50)" />
                                    </div>

                                    <H4 text={`$ ${item.price}`} />

                                </div>
                            </div>
                        )
                    })
                }
            </Slider>
        </div>
    )
}

export default Shelf;
