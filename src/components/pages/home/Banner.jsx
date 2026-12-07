import Btn from "../../../ui/Btn"
import Para from "../../../ui/Para"

const Banner = function(){

    return(
        <section className="my-10 py-34.75">
            <div className="container relative">
                <div className="bannner"></div>
                <div className="pl-27 flex flex-col items-start gap-10">
                    <h1 className="w-125.75 text-black1 text-[56px] font-pops font-bold leading-17">Your One-Stop Electronic Market</h1>
                    <Para text='Welcome to e-shop, a place where you can buy everything about electronics. Sale every day!' className='w-128.5'></Para>
                    <Btn text='shop now'></Btn>
                </div>
            </div>
        </section>
    )
}

export default Banner
