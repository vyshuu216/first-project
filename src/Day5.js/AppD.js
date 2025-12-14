
import MenuD from './Day4/MenuD';
import WorkareaD from './Day4/WorkareaD';
import LogoD from './Day4/LogoD';
import TableD from './Day4/TableD';
import PanelD from './Day4/PanelD';
import Main from './Navigation.js/Main';
import Details from './Navigation.js/Details';
import PrincipalMenu from './Saturday.js/PrincipalMenu';
import './App.css';
/*const gold=[
    {month: 'Jan',maxprice: 1000,minprice: 500},
    {month: 'Feb',maxprice: 2000,minprice: 1000},
    {month: 'Mar',maxprice: 2500,minprice: 150},
    {month: 'Apr',maxprice: 1250,minprice: 570},
    {month: 'May',maxprice: 2250,minprice: 1250}
  ]
  return(
    <div>
      <LineChart width={500} height={500} data={gold}>
        <CartesianGrid stroke="black"></CartesianGrid>
        <XAxis dataKey="month"></XAxis>
        <YAxis dataKey="maxprice"></YAxis> 
        <Tooltip />
        <Line type="monotone" dataKey="maxprice" stroke="blue"></Line>
        <Line type="monotone" dataKey="minprice" stroke="red"></Line>
      </LineChart>
    </div>
  );
}
function App(){
  return(
    <div>
      <LineChartex />
    </div>
  );
}
export default App;  
function LineChartex(){
  const data=[
    {x:'1',y:'1'},
    {x:'2',y:'3'},
    {x:'3',y:'5'},
    {x:'4',y:'7'},
    {x:'5',y:'11'}
  ]
  return(
    <div>
      <LineChart height={500} width={500} data={data}>
      <CartesianGrid stroke='black'></CartesianGrid>
      <XAxis dataKey="x" />
      <YAxis dataKey="y" />
      <Line type="monotone" dataKey="x" stroke="blue"></Line>
      <Line type="monotone" dataKey="y" stroke="red"></Line>
      <Tooltip />
      </LineChart>
    </div>
     );
}
function App() {
  const [sname,setSname]=useState('');
  const [sno,setSrno]=useState('');
  const [msg,setMsg]=useState([]);
  const [email,setEmail]=useState('');
  const [Phoneno,setPhoneno]=useState('');
  const handleSubmit=async(event)=>{
    event.preventDefault();
    const data={name:sname,rno:sno};
    const response= await fetch("http://localhost:4000/save",{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
        });
    const msg=await response.text();
    alert(msg);
  }
    return(
    <div>
      <form onSubmit={handleSubmit}>
        SName: <input type='text' name='t1' onChange={(e)=>{setSname(e.target.value)}}></input>
        SRno: <input type='text' name='t2' onChange={(e)=>{setSrno(e.target.value)}}></input>
        <input type='submit' value="save info"></input>
      </form>
      const getDetails = async(event)=>{
        event.preventDefault();
        const data = {srno:sno};
        const response=await fetch("http://localhost:4000/getDetails",{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify(data)
      });
      const msg=await response.text();
      setMsg(msg.split(','));
    }
        return(
          <div>
            <form onSubmit={getDetails}>
            Enter the Roll number: <input type="text" name='t1' onChange={(e)=>{setSrno(e.target.value)}}></input>
            <input type='submit' value="getdetails"></input><br />
            <table border={1}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone number</th>
                </tr>
                <tr>
                  <td>{msg[0]}</td>
                  <td>{msg[2]}</td>
                  <td>{msg[8]}</td>
                  
                </tr>
              </thead>
            </table>
</form>
    </div>
  );

}

import { useState } from 'react';
import Skill from './Final.js/Skill';
  function App() {
 const[sname,setName] = useState("");
  const[srno,setRno] = useState("");
  const[scont,setContact] = useState("");
  const[msg,setMsg] = useState([]);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = { name: sname, rno: srno, cont: scont};
    const response = await fetch("http://localhost:4000/submit", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const msg = await response.text();
    alert(msg);
  };
  return (
    <div>
     <form onSubmit={handleSubmit}>
      Name :- <input type='text' name='t1' onChange={(event)=>{setName(event.target.value)}}></input><br></br>
      Roll :- <input type='text' name='t2' onChange={(event)=>{setRno(event.target.value)}}></input><br></br>
      Contact:- <input type='text' name='t3' onChange={(event)=>{setContact(event.target.value)}}></input><br></br>
      <input type='submit' value='Get Details'></input><br />
      
      </form>
    </div>
  );
}
return(
  <div>
    <Skill />

  </div>
);
  
export default App;*/