import Btn from "../../../ui/Btn"
import H2 from "../../../ui/headers/H2"
import Img from "../../../ui/Img"
import Para from "../../../ui/Para"
import Pexels from '../../../assets/img/pexels.jpg'

const Updates = function(){

    return(
        <section className="my-20">
            <div className="py-25 container bg-white1 rounded-xl">
                <div className="flex justify-between items-center">
                    <div className="pl-25 flex flex-col items-start gap-5">
                        <H2 text='Get Our Updates'></H2>
                        <Para className='w-128.5' text='Browse our wide selection of electronics and find the perfect promo for you from newsletter.'></Para>
                        <input type="email" name="mail" className="p-6 w-123.5 text-black1/75 font-monts border border-black1/50 rounded-xl outline-0" placeholder="Enter your email"/>
                        <Btn text='subscribe'></Btn>
                    </div>
                    <Img src={Pexels} alt='pic' className="w-[50%] object-covntain"></Img>
                </div>
            </div>
        </section>
    )
}

export default Updates