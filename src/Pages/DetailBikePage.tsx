import { useLoaderData } from "react-router-dom";
import type { Bike } from "./datastructure";

export default function DetailBikePage(){
    const bike:Bike = useLoaderData<any>();
    console.log(bike);
    return(
            <div>
                <h2> {bike.brand_name}</h2>
                <p>{bike.model}</p>
                <p>{bike.engine_capacity}</p>
                <p>{bike.mileage}</p>
                <p>{bike.cost}</p>
                <p>{bike.country_of_origin}</p>
            </div>
        )
        
}