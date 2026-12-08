import BreadCrumb from "../../components/common/BreadCrumb"
import Checkout from "../../components/pages/checkout/Checkout"
import Updates from "../../components/pages/home/Updates"

const CheckoutIndex = function(){

    return(
        <section className="my-16">
            <div className="container">
                <div className="flex flex-col items-start gap-16">
                    <BreadCrumb text='checkout' roottext='cart'></BreadCrumb>
                    <Checkout></Checkout>
                    <Updates></Updates>
                </div>
            </div>
        </section>
    )
}

export default CheckoutIndex