import { useContext } from "react";
import type { UserProps } from "./datastructure";
import { myAddress } from "./ComponentA";

export const ComponentD = ({name,prof,age,dob,aspirations}:UserProps)=>{
    const address = useContext(myAddress);
    return (
        <div className="box">
            <h4>Container D</h4>
            <p>Hello! My name is {name} and am currently a {prof}</p>
            <p>my age is {age} and born on {dob?dob.toLocaleDateString():`shhh! d.o.b should be confidential`}</p>
            <p>My aspiration is to become {aspirations.join(", ")}</p>
        <p>I am from {address.street_name && address.road_number ? address.street_name+", "+ address.road_number : ""}{address.city_name}, {address.country}</p>
        </div>
    )

}