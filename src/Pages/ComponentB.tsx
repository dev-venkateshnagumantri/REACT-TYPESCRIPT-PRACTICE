import { ComponentC } from "./ComponentC";
import type { UserProps } from "./datastructure";

function ComponentB({data}:{data:UserProps}){


    return (
        <div className="box">
            <h4>Container B</h4>
            <ComponentC data={data}/>
        </div>
    )
}

export default ComponentB;