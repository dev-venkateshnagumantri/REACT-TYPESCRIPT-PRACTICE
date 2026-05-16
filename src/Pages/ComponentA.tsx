import { createContext } from "react";
import ComponentB from "./ComponentB";
import type { House, UserProps } from "./datastructure";

export const myAddress = createContext<House | null>(null);

function ComponentA(){
    
    const address: House = {
        city_name : "Hyderabad",
        country : "India",
        executeSimpleLogger(){
            console.log("this is sample testing")
        },
    }

    const user: UserProps = {
        name : "Venkat", 
        prof : "Software Developer", 
        age : 24, 
        dob : new Date("2001-11-14"), 
        aspirations : ["AI Fullstack Engineer", "Video Editor", "Youtuber", "Economist"]
    }

    return (
        <div className="box">
            <h4>Container A</h4>
            <p>Hello! My name is {user.name} know about me in next boxes</p>
            <myAddress.Provider value={address}>
                <ComponentB data={user}   />
            </myAddress.Provider>
            
        </div>
    )
}

export default ComponentA;