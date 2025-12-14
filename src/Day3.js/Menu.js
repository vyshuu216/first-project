import React from 'react';
import {Link,Route,Routes,BrowserRouter} from 'react-router-dom';
function Cabout(){
    return(
        <div>
            <p>Iam cabout</p>
        </div>
    );
}
function Sabout(){
    return(
        <div>
            <p>iam sabout</p>
        </div>
    );
}
function Menu(){
        return (
            <BrowserRouter>
            <div className='menu'>
                <div>
                <div className='item' ><Link to="/Home">Home</Link></div>
                <div className='item'>about
                  
                     <div><Link className='link' to="/cabout">Clg about</Link></div>
                     <div><Link className='link' to="/sabout">Student about</Link></div>
                </div>
                <div className='item' >contact</div>
                <div className='item'> Student details</div>
                <div className='item'>Faculty details</div>
                </div>
            </div>
            <Routes>
                <Route path="/Home" element="Home"></Route>
                <Route path="/cabout" element={<Cabout />}></Route>
                <Route path="/sabout" element={<Sabout />}></Route>          
                </Routes>
            </BrowserRouter>
        );
    }
export default Menu;