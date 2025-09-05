const express=require('express');
// const {arr}=require('./coll');
const Home=require('../model/home');
const viewall=express.Router();

viewall.get('/viewall',(req,res)=>{
  Home.fetchall().then(([arr])=>{
    console.log(arr);
  res.render('viewall',{arr:arr});
  }).catch(err =>{
    console.log("this is the error from the code ");
  })
 
})
module.exports=viewall;