const express=require('express');
const addst=express.Router();
const getadd=require('../controller/home');

addst.get('/addst',getadd);

module.exports=addst;