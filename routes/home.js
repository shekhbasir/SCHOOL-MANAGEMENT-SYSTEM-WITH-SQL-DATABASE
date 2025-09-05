const express=require('express');
const gethome=require('../controller/home');
const home=express.Router();


home.get('/',module.exports=(req,res)=>{
  res.render('home');
});
module.exports=home;