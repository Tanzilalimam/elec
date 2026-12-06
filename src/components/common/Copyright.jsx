import { NavLink } from "react-router-dom"
import Span from "./Span"
import Line from "./Line"

const Copyright = function(){
let date = new Date();
let crrYear = date.getFullYear();

    return(
        <div className="pt-3 flex justify-between items-center">
            <Span text={`Copyright © ${crrYear} E-Shop. All Rights Reserved.`}></Span>
            <div className="flex items-center gap-3">
            <NavLink to={'/policy'}>
            <Span text={'Privacy Policy'}></Span>
            </NavLink>
            <Line></Line>
            <NavLink to={'/terms'}>
            <Span text={'Terms & condition'}></Span>
            </NavLink>
            <Line></Line>
            <NavLink to={'/contact'}>
            <Span text={'Sitemap'}></Span>
            </NavLink>
            </div>
        </div>
    )
}

export default Copyright