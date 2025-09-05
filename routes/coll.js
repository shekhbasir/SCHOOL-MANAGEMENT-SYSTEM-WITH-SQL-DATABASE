const express=require('express');
const Home=require('../model/home');
const coll=express.Router();

let arr=[];

coll.post('/coll',(req,res)=>{

  const {roll,name1,class1,mark}=req.body;
  const createobj=new Home(roll,name1,class1,mark);
createobj.save()
  .then(() => Home.fetchall())
  .then(([rows]) => {
    console.log(rows);
    res.redirect('/');
  })
  .catch(err => {
    console.log("this is the error will be generated ", err);
  });

 
})
// exports.arr=arr;
exports.coll=coll;