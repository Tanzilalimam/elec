import Span from "./Span"
import Line from "./Line"

const Copyright = function(){
let date = new Date();
let crrYear = date.getFullYear();

    return(
        <div className="pt-3 flex justify-between items-center">
            <Span text={`Copyright © ${crrYear} E-Shop. All Rights Reserved.`}></Span>
            <div className="flex items-center gap-3">
            <Span text={'Privacy Policy'}></Span>
            <Line></Line>
            <Span text={'Terms & condition'}></Span>
            <Line></Line>
            <Span text={'sitemap'}></Span>
            </div>
        </div>
    )
}

export default Copyright