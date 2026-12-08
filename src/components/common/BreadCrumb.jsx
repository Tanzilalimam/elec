
const BreadCrumb = function({className, text, roottext}){
    return(
        <div className="flex flex-col gap-5">
                        <h2 className={`${className} text-[56px] text-black1 font-pops font-bold uppercase`}>{text}</h2>
                        <div className="flex items-center gap-2">
                            <div className={`${className} text-black1 font-monts uppercase`}>{roottext}</div>
                            <span className="w-0.5 h-4 bg-black1"></span>
                            <div className={`${className} text-black1/50 font-monts font-bold uppercase`}>{text}</div>
                        </div>
                    </div>
    )
}

export default BreadCrumb