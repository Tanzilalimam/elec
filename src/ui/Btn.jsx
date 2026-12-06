
const Btn = function({className, text, onClick}){

    return(
        <button className={`${className} py-4 px-10 bg-orange1 text-white text-xl font-monts font-bold rounded-[10px] capitalize cursor-pointer`} onClick={onClick}>{text}</button>
    )
}

export default Btn