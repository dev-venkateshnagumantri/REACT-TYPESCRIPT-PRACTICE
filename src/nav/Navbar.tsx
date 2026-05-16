
import { NavLink, useNavigate } from "react-router-dom";
import react from '../assets/react.svg';

function Navbar(){

    const navigate = useNavigate(); 
    return(
        <div className="menu-container">
            <NavLink to="/"><img src={react} alt='' width='40px'/></NavLink>
            <ul>
                
                <NavLink to="check-props/"><li className="list-item">CheckProps</li></NavLink>
                
                <NavLink to="use-state/"><li className="list-item">UseState</li></NavLink>
                <NavLink to="use-ref/"><li className="list-item">UseRef</li></NavLink>
                <NavLink to="to-do/"><li className="list-item">to-do feature</li></NavLink>
                <NavLink to="fetch-data/"><li className="list-item">fetch backend data</li></NavLink>
                <button onClick={()=>{return navigate('check-props/',{replace:true});}}>Get Started</button>
            </ul>
        </div>
    );
}

export default Navbar;