import { Link, useLoaderData } from "react-router-dom";
import type { Bike } from "./datastructure";


export default function PythonServerData(){
    const bikesData:Bike[] = useLoaderData<any>();
    return(
        <div>
            <h2>List of my favourite bikes are: </h2>
            {
                bikesData.map(
                    (bike: Bike, index: number)=>{
                        return (
                            <div key={index}>
                                <Link to={bike.id.toString()} ><h4>{bike.brand_name}</h4></Link>
                                <p>{bike.model}</p>
                                <p>{bike.cost}</p>
                                <p>{bike.country_of_origin}</p>

                            </div>
                            

                        )
                    }
                )
            }
        </div>
    )
}

export const favBikesLoader = async ()=>{
    const resp = await fetch("http://127.0.0.1:8000/getAll");
    if (!resp.ok){
        throw Error("Could not load bikes");
    }
    return resp.json();
}

export const favBikeDetailLoader = async ({params})=>{
    const {id} = params;
    const resp = await fetch(`http://127.0.0.1:8000/getAll/${id}`);
    if (!resp.ok){
        throw Error("Could not load bikes");
    }
    return resp.json();
}