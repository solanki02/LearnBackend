require('dotenv').config()
const express=require('express');


const app=express();


app.get('/',(req,res)=>{
  res.send('hello world!!');
})

app.get('/login',(req,res)=>{
    res.send('this is the login page');
})

app.get('/signup',(req,res)=>{
    res.send('<h1>this is signup</h1>');
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>this is youtube</h2>');
})
app.listen(process.env.PORT,()=>{
    console.log(`this is myyyyyyyyyyyyyyyyyyyyyy ${process.env.PORT}`);
})

