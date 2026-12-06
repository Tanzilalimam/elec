import H6 from "../../../ui/H6";
import Para2 from "../../../ui/Para2";
import dummyData from "../../../dummy/dummyData";

const Responsibility = function(){

    return(
        <section>
            <div className="container">
                <div className="grid grid-cols-4 gap-11.75">
                    {
                        dummyData.values.map((item)=>{
                            let Icn = item.icon;
                            return(
                            <div key={item.id} className="flex items-center gap-6">
                            <Icn className="text-[40px]"/>
                            <div className="flex flex-col gap-3">
                            <H6 text={item.label}></H6>
                            <Para2 text={item.text} className='w-65.75'></Para2>
                            </div>
                            </div>
                            )})
                    }
                </div>
            </div>
        </section>
    )
}

export default Responsibility