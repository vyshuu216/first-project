import React from "react";
function Example2(){
    return(
        <div>
        <h1>This is example2</h1>
            <Display3 />
            <Display4 />
        </div>
    );
}
function Display3(){
    return(
        <div>
            <p>Display3</p>
        </div>
    );
}
const Display4=()=>{
    return(
        <div>
            <p>Display4</p>
        </div>
    );
}
export default Example2;