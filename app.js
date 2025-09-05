const express=require('express');
const home=require('./routes/home');
const path=require('path');
const addst=require('./routes/addst');
const {coll}=require('./routes/coll');
const viewall=require('./routes/viewall');
const app=express();


app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));


//here i am going to using the all routes
app.use(home);
app.use(addst);
app.use(coll);
app.use(viewall);


const port=8653;
app.listen(port,()=>{
  console.log(`Running server http://localhost:${port}`);
})