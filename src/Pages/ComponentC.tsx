import { useContext } from "react";
import { myAddress } from "./ComponentA";
import { ComponentD } from "./ComponentD";
import type { UserProps } from "./datastructure";

export const ComponentC = ({data}:{data:UserProps})=>{
    const address = useContext(myAddress);
    if (address){
        address.executeSimpleLogger?.();
    }
    return (
        <div className="box">
            <h4>Container C</h4>
            <p>I belongs to {address.city_name}</p>

            <ComponentD {...data}/>
        </div>
    )

}