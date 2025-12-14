/*
import React from 'react';

function Details() {
  let names = [];

  function handleSubmit() {
    const input = document.getElementById('nameInput');
    const value = input.value.trim();

    if (value !== '') {
      names.push(value);

      // Update the display
      const output = document.getElementById('output');
      output.innerHTML = names.map(name => <div>${name}</div>`).join('');

      // Clear input
      input.value = '';
      input.focus();
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  }
  return (
    <div style={{ margin: '20px' }}>
      <h3>Details</h3>

      {/* Display Box *
      <div style={{ display: 'flex', border: '2px solid black', padding: '10px' }}>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
          <strong>Home</strong>
          <div id="output"></div>
        </div>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
          <strong>Student</strong>
          <div>A</div>
          <div>B</div>
          <div>C</div>
          <div>D</div>
        </div>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
          <strong>Faculty</strong>
          <div>12</div>
        </div>
      </div>
      <input
        id="nameInput"
        type="text"
        placeholder="Enter name"
        onKeyDown={handleKey}
        style={{ marginTop: '10px', padding: '5px', width: '200px' }}
      />
      <button onClick={handleSubmit} style={{ marginLeft: '10px', padding: '5px 10px' }}>
        Submit
      </button>
    </div>
  );
}

export default Details;

import React from 'react';
function Details() {
  let names = []; 
  function handleLiveInput(e){
    // Live preview (just last typed name)
    document.getElementById('livePreview').innerText = e.target.value;
    //handleLiveInput(e.target.value);
  }
  function handleSubmit() {
    const input = document.getElementById('nameInput');
    const name = input.value.trim();
    const list = document.getElementById('nameList');
    if (name !== '') {
      // Add to the list display
      const div = document.createElement('div');
      div.textContent = name;
      list.appendChild(div);
    // Clear input and preview
      input.value = '';
      document.getElementById('livePreview').innerText = '';
      input.focus();
    }
  }
  function handleKey(e) {
    if (e.key === 'Enter') {
      e.preventDefault(); // prevent form reload
      handleSubmit();
    }
  }
  return (
    <div style={{ margin: '20px' }}>
      <h3>Details</h3>

      <div style={{ display: 'flex', border: '2px solid black', padding: '10px' }}>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px', width: '200px' }}>
          <strong>Home</strong>
          <div id="nameList" style={{ marginTop: '10px', color: 'blue' }}></div>
          <div id="livePreview" style={{ marginTop: '10px', color: 'gray', fontStyle: 'italic' }}></div>
        </div>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px', width: '200px' }}>
          <strong>Student</strong>
          
          <div>A</div>
          <div>B</div>
          <div>C</div>
          <div>D</div>
        </div>
        <div style={{ border: '1px solid black', padding: '10px', margin: '5px', width: '200px' }}>
          <strong>Faculty</strong>
          <div>12</div>
        </div>
      </div>

      <input
        id="nameInput"
        type="text"
        placeholder="Enter a name"
        onInput={handleLiveInput}
        onKeyDown={handleKey}
        style={{ padding: '5px', width: '200px', marginTop: '10px' }}
      />
      <button
        onClick={handleSubmit}
        style={{ marginLeft: '10px', padding: '5px 10px' }}
      >
        Submit
      </button>
    </div>
  );
}
export default Details;
 return(
      <div>
        <div className='navigation'>
        <div className='student'>Student
        <div>{name}</div><br></br>
        </div>
        <div className='student'>Faculty
        <div>{rno}</div>
        </div>
        <div className='student'> Photo
      <div>{<img src={photo?URL.createObjectURL(photo):''} style={{width:'80px'}}/>}</div>
        </div>
       </div>
        
        </div>
*/

import React , {useState} from 'react';
import { BrowserRouter, Route } from 'react-router-dom';
function Details(){
  const[name,setName]= useState("");
    const[rno,setRno]= useState("");
    const[fname,setFname]=useState("");
    const[dob,setDob]=useState("");
    const[gen,setGen]=useState();
    const[mno,setMno]=useState("");
    const[email,setEmail]=useState("");
    const[photo,setPhoto]=useState(null);
    const[result,setResult]=useState(""); //checkbox
    const[qualif,setQualif]=useState({Tenth:false,Inter:false,Btech:false,Diploma:false}); //checkbox
    function Submit(){
      document.writeln("submitted");
    }
    function Updating(event){
      setName(event.target.value);
    }
    function via(event){
      const{value,checked}=event.target;
      const updatedQual={...qualif,[value]:checked};
      setQualif(updatedQual);

      let result="";
      if(updatedQual.Tenth) result+="Tenth";
      if(updatedQual.Inter) result+="Inter";
      if(updatedQual.Diploma) result+="Diploma";
      if(updatedQual.Btech) result+="Btech";

      setResult(result.trim());
    }
   return(
    <div style={{padding:'20px'}}>
      <table border={1} >
      <thead>
      <th>Student Id</th>
      <th>Student Name</th>
      <th>Father Name</th>
      <th>Date of Birth</th>
      <th>Gender</th>
      <th>Mobile Number</th>
      <th>Email</th>
      <th>Photo</th>
      <th>Courses</th>
      </thead>
      <tbody>
        <tr>
        <td>{name}</td>
        <td>{rno}</td>
        <td>{fname}</td>
        <td>{dob}</td>
        <td>{gen}</td>
        <td>{mno}</td>
        <td>{email}</td>
        <td>{<img src={photo?URL.createObjectURL(photo):''}width="100"/>}</td>
        <td>{result}</td>
        </tr>
      </tbody>
    </table>
    <div>
    <h1> ADD NEW STUDNET DETAILS</h1>
    <form onSubmit={Submit}>
      Student Id: <input type='text' name="name" onChange={Updating}></input><br></br>
      Student name: <input type='text' name="rno" onChange={(event)=>{setRno(event.target.value)}}/><br></br>
      Father name: <input type='text' name='fname' onChange={(event)=>setFname(event.target.value)}/><br></br>
      DOB: <input type='date' name='dob' onChange={(event)=>setDob(event.target.value)}/><br></br>
      Gender: <input type='radio' name='gen' value="Male" onChange={(event)=>setGen(event.target.value)}/>Male
      <input type='radio' name="gen" value="Female" onChange={(event)=>setGen(event.target.value)}/>Female<br />
      Mobile number: <input type='text' name='mno' onChange={(event)=>setMno(event.target.value)}/><br />
      Email: <input type='text' name='email' onChange={(event)=>setEmail(event.target.value)}/><br />
      photo <input type='file' name="photo" onChange={(event)=>setPhoto(event.target.files[0])}/><br />
      Courses <input type='text' name="result" onChange={(event)=>setResult(event.target.value)}/><br />
      <input type='checkbox' value="Tenth" onChange={via}/>Tenth
      <input type='checkbox' value="Inter" onChange={via}/>Inter
      <input type='checkbox' value="Diploma" onChange={via}/>Diploma
      <input type='checkbox' value="Btech" onChange={via}/>Btech <br />
      <button onClick={Submit}>Submit</button>
      </form>
    </div>
     </div>  
    
    );
}
export default Details;