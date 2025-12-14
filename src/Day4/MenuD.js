import React from "react";
import {Link,Route,Routes,BrowserRouter} from 'react-router-dom';
function Home(){
    return(
        <div>
            I am home component
        </div>
    );
}

function About(){
    return(
        <div>
            I am About Component
        </div>
    );
}
function Menu(){
    return(
        <BrowserRouter>
        <div className="menu">
            <div className="item"><Link to="/Home" >Home</Link></div>
            <div className="item" >About
                <div className="subitems">
                    <div> <Link to="/About">Clg About</Link></div>
                    <div> <Link to="/Sabout">Faculty Details </Link></div>
                </div>
            </div>
            <div className="item">Student Details</div>
            <div className="item">Examination Branch</div>
            <div className="item">About</div>
            <div className="item">Contact</div>
        </div>
        <Routes>
            <Route path="/Home" element={<Home  />}></Route>
            <Route path="/About" element={<About />}></Route>
            <Route path="/Sabout" element="Sabout"></Route>
        </Routes>
        </BrowserRouter>
    );
}


export default Menu;