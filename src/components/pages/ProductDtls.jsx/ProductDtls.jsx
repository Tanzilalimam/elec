// import DynamicPro from "./DynamicPro"
// import RelatedPros from "./RelatedPros"
// import Updates from "../home/Updates"

// const ProductDtls = function(){

//     return(
//         <section className="my-20">
//             <div className="container">
//                 <div className="flex flex-col items-start gap-15">
//                 <DynamicPro></DynamicPro>
//                 <RelatedPros></RelatedPros>
//                 <Updates></Updates>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default ProductDtls



import DynamicPro from "./DynamicPro";
import RelatedPros from "./RelatedPros";
import Updates from "../home/Updates";

const ProductDtls = function () {
    return (
        <section className="my-16 md:my-20">
            <div className="container">
                <div className="flex flex-col items-start gap-12 md:gap-16">
                    <DynamicPro />
                    <RelatedPros />
                    <Updates />
                </div>
            </div>
        </section>
    );
};

export default ProductDtls;
