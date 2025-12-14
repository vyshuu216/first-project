/*const express = require('express');
const cors=  require('cors');
const bodyp =require('body-parser'); //used for converting JSON to object type
const fs=require('fs');
const mysql=require('mysql');
const app=express();
app.use(cors());
app.use(bodyp.json());
const conn=mysql.createConnection({
  host:'localhost',user:'root',password:"",database:'kitsw',
});
app.post('/submit',(req,res)=>{
const {name,rno,contact}= req.body;
const sql="insert into sinfo(name,id,contact)values(?,?,?)";
conn.query(sql,[name,rno,contact],(err,result)=>{
  if(err)
  {
    console.log("failed to execute"+err);
    return;
  }
  res.send("Table inserted successfully");
});

}); send back information from server to client... client is waiting at fetch message
app.listen(4000,()=>{
  console.log('running on http://localhost:4000')
});
*/
const express = require('express');
const cors = require('cors');
const bp = require('body-parser');
const app = express();
const mysql = require('mysql');
app.use(cors());
app.use(bp.json());
const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',       
  database: 'kitsw',   
});
app.post('/submit', (req, res) => {
  const {name,rno,cont}= req.body;
  const sql = "INSERT INTO Sinfo (name, id, contact) VALUES (?, ?, ?)";
  conn.query(sql,[name,rno,cont],(err,result)=>{
    if(err){
      console.log("Failed to execute "+err);
      return
    }
    res.send("Table Inserted Successfully");
  })
});

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});