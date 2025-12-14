import React from "react";
function Panel(){
    return(
        <div style={{padding:"30px",border:'solid 2px',margin:'10px',borderRadius:'10px',display:"flex",flexDirection:"row",justifyContent:"space-evenly",background:"linear-gradient(to right,pink,white)"}}>
            <div className="panel">
                <h1>Admissions</h1>
                <ul>
                    <li>Btech</li>
                    <li>Mtech</li>
                    <li>MBA</li>
                </ul>
            
        </div>
        <div className="panel">
            <h1>Contact</h1>
            <ul>
                <li>Phone: 123-456-7890</li>
                <li>Email: email@123.com </li>
                <li>Address: 123 Main St, City, State, Zip</li>
            </ul>
        </div>
        <div className="panel">
            <h1>Location</h1>
            <a href="https://www.google.com/maps/place/KITS+Warangal/@18.0542728,79.5350866,723m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a3348b658b48ac9:0x6af9765417f433d!8m2!3d18.0542728!4d79.5350866!16s%2Fg%2F11hbnshg9f?entry=ttu&g_ep=EgoyMDI1MDUyNi4wIKXMDSoASAFQAw%3D%3D" target="_blank" className="blink">View on Google Maps</a>
                        <ul>
                <li>City: Warangal</li>
                <li>State: Telangana</li>
                <li>Country: India</li>
                </ul>
        </div>
        </div>
    );
}
export default Panel;