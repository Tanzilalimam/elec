import BreadCrumb from "../../components/common/BreadCrumb"
import Carts from "../../components/pages/carts/Carts"
import Responsibility from "../../components/pages/home/Responsibility"

const CartsIndex = function(){

    return(
        <section className="my-16">
            <div className="container">
                <div className="flex flex-col items-start gap-15">
                    <BreadCrumb text='cart' roottext='home'></BreadCrumb>
                    <Carts></Carts>
                    <Responsibility></Responsibility>
                </div>
            </div>
        </section>
    )
}

export default CartsIndex