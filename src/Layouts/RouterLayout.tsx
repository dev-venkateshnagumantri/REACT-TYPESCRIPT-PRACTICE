import { Outlet } from "react-router-dom";
import Navbar from "../nav/Navbar";


function RouterLayout(){
    console.log("welcome");
    return(
        <div>
            <Navbar />
            <div className="container">
                <Outlet />
            </div>
        </div>
    )


}

export default RouterLayout;