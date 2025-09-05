let arr=[];
const db=require('../database/home');
module.exports=class Home{
  constructor(roll,name1,class1,mark){
    this.roll=roll;
    this.name1=name1;
    this.class1=class1;
    this.mark=mark;
  }
  save(){
    return db.execute('insert into basir(roll,name1,class1,mark)values(?,?,?,?)',[this.roll,this.name1,this.class1,this.mark]);
  }
  static fetchall(){
    return db.execute("SELECT *from basir");
  }
}