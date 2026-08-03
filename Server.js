import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(express.json());
app.use(cors());

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Harshi@2006',
    database:'portfolio'
})

db.connect((err)=>{
    if(err){
        console.log('Error connecting to the database:',err);
        return;
    }
    console.log('Connected to the database');
});

app.get('/home',(req,res)=>{
    res.send("hello world");
    console.log("hello world");
})

app.post('/contacts',async(req,res)=>{
    const { Name, Email, Message } = req.body;
    console.log(req.body);
    db.query(`insert into contacts(Name, Email,Message) values(?,?,?)`,[Name,Email,Message],(err,result)=>{
        if(err){
            console.log("error inserting into database.",err);
            res.send("error inserting into the database");
            return;
        }
        res.send("Thankyou for sending the message.Great to connect with you!!");
    })
})