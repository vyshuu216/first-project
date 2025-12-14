import React, { useEffect, useState } from 'react';
function ExampleState(){
  const[name,setName]= useState("");
  const[rno,setRno]= useState("");
  function Updating(event){
    setName(event.target.value);
  }
  return(
    <div>
     Username <input type='text' name="name" onChange={Updating}></input><br></br>
     rollno <input type='text' name="rno" onChange={(event)=>{setRno(event.target.value)}}></input><br></br>
     name:{name}<br></br>
     rollno:{rno}
    </div>
  );
}