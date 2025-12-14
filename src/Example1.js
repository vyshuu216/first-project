import React from "react";
function Example1(){
    return(
        <div>
            <h1 >This is example1</h1>
            <Display1 />
            <Display2 />
        </div>
    );
}
function Display1(){
    return(
        <div>
            <p>Display1</p>
        </div>
    );
}
const Display2=()=>{
    return(
        <div>
            <p>Display2</p>
        </div>
    );
}
export default Example1;