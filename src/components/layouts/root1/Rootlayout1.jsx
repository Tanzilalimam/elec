import { Outlet } from "react-router-dom"
import Nav from "../nav1/nav"
import Footer1 from "../footer1/Footer1"

const Rootlayout1 = function(){

    return(
        <>
        <Nav></Nav>
        <Outlet></Outlet>
        <Footer1></Footer1>
        </>
    )
}

export default Rootlayout1