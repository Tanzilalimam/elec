import Banner from "../../components/pages/home/Banner"
import Responsibility from "../../components/pages/home/Responsibility"
import Featuredpro from "../../components/pages/home/Featuredpro"
import Promobanner from "../../components/pages/home/Promobanner"
import Newproducts from "../../components/pages/home/Newproducts"
import Springsale from "../../components/pages/home/Springsale"
import BestSeller from "../../components/pages/home/BestSeller"
import Faq from "../../components/pages/home/Faq"
import TechTalk from "../../components/pages/home/TechTalk"
import Company from "../../components/pages/home/Company"
import Updates from "../../components/pages/home/Updates"

const HomeIndex = function(){

    return(
        <>
        <Banner></Banner>
        <Responsibility></Responsibility>
        <Featuredpro></Featuredpro>
        <Promobanner></Promobanner>
        <Newproducts></Newproducts>
        <Springsale></Springsale>
        <BestSeller></BestSeller>
        <Faq></Faq>
        <TechTalk></TechTalk>
        <Company></Company>
        <Updates></Updates>
        </>
    )
}

export default HomeIndex