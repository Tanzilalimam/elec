import Img from "../../ui/Img"
import Span from "./Span"
import H4 from "../../ui/headers/H4"
import { IoStarSharp } from "react-icons/io5";
import dummyData from "../../dummy/dummyData";

import Slider from "react-slick";

const Shelf = function(){

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };
  
  return (
    <div className="slider-container">
      <Slider {...settings}>
      {
    dummyData.products.map((item)=>{
    return(
    <div key={item.id} className="px-2">
        <div className="p-6 flex w-71.25 flex-col items-start gap-4 rounded-xl hover:border border-black1/25">
            <Img src={item.img} alt='pic' className="w-full h-53.5 bg-white object-contain"></Img>
            <Span className='uppercase' text={item.pName}></Span>
            <H4 text={item.title}></H4>
            <div className="flex items-center gap-1">
            {
                [0,1,2,3,4].map((index)=>{
                    return(
                        <IoStarSharp key={index} className="text-yellow1 text-xl"/>
                    )
                })
            }
            <Span text='(50)'></Span>
            </div>
            <H4 text={`$ ${item.price}`}></H4>
        </div>
    </div>
    )})
}  
      </Slider>
    </div>
  );
}

export default Shelf