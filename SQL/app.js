const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const {v4: uuidv4} = require("uuid");
const methodOverride = require('method-override');
app.use(methodOverride("_methode"));
app.use(express.urlencoded({extended: true}));



app.set("view engine",'ejs')
app.set("views",path.join(__dirname, "views"));
const  {faker}  = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "delta_app",
    password: "Sumit_Yadav_303"
});
let  getRandomuser = () => {
    return [
       faker.datatype.uuid(),
       faker.internet.username(), // before version 9.1.0, use userName()
       faker.internet.email(),
      faker.internet.password(),
      
    ];
  };   
  // setting up express app
  // GET - Fetch and  show total number of users on our app.
// this is your home route
app.get("/",(req,res) => {
    let q = `SELECT COUNT(*) FROM USER`;
    try {
        connection.query(q,(err,result) => {
            if(err) throw err;
            console.log(result);
            
            let count = result[0]["COUNT(*)"];
            console.log(count);
            
            res.render("home.ejs",{count});
        });
    } catch(err){
        console.log(err);
        res.send("some error in db");
    }

});

app.get("/user", (req,res)=>{
    let q = `select * from user`;
    try{
        connection.query(q,(err,users) => {
            if(err) throw err;
            res.render("showusers.ejs",{users});
            
            

        });
    } catch (err){
        console.log(err);
        res.send("some want wrong:");
        
    }

});

//edit route
app.get("/user/:id/edit", (req,res) => {
    let {id} = req.params;   
    let q = `select * from user where id='${id}'`;
    try {
        connection.query(q, (err,result) => {
            if(err) throw(err);
            let user = result[0];
            console.log("this user data",user);
            res.render("edit.ejs", {user});
            
            

        });
    } catch (err){
        console.log(err);
        res.send("somthing want wrong:");
    }
   
});

// update route
app.patch("/user/:id", (req,res) => {
    
    let {id} = req.params;   
    let {password1: FormPass, username : newUsername} = req.body;
    let q = `select * from user where id='${id}'`;
    try {
        connection.query(q, (err,result) => {
            if(err) throw(err);
            let user = result[0];
            if(FormPass != user.password1){
                res.send("somting want wrong !");
            } else {
                let q2 = `UPDATE user set username ='${newUsername}' where id='${id}'`;
                connection.query(q2, (err,result) => {
                    if(err) throw(err);
                    console.log("This is result data is =",result);
                    // res.send(result)
                    res.redirect("/user")
                    

                });

            }

            
         
    
        });
    } catch (err){
        console.log(err);
        res.send("somthing want wrong:");
    }
   
});

app.get("/user/new", (req,res) => {
    res.render("newUser");
});

app.post("/user/new", (req,res) => {
    let {username, email, password1} = req.body;
    let id = uuidv4();
    let q = `INSERT INTO user (id,username,email,password1) VALUES ("${id}","${username}","${email}","${password1}")`;

    try {
        connection.query(q, (err,result) => {
            if(err) throw err;
            console.log("add new user in your database :",q);
            res.redirect("/user");
            
        });
    } catch {
        res.send("some error occurred:");
    }

  
});

app.get("/user/:id/delete", (req,res) => {
    let {id} = req.params;
    q = `select * from user where id = "${id}"`;

    
    try {
        connection.query(q,(err,result) => {
            if(err) throw err;
            let user = result[0];
            res.render("delete.ejs", {user});
            
            
        });
    } catch (err){
        res.send("somting want wrong");
    }
    


});

app.delete("/user/:id/",(req,res) => {
    let {id} = req.params;
    let {password1} = req.body;
    console.log(password1);
    
    let q = `select * from user where id = "${id}"`;
    connection.query(q,(err,result) =>{
        if(err) throw(err);
        let user = result[0];

        if(user.password1 != password1){
            res.send("something want wrong: ");
        } else {
            console.log(result);
            console.log("deleted!");
            res.redirect("/user");
            
            
        }
    });
   
    
});

app.listen(port, () => {
    console.log("server is running right now:",port);
    
    
})
















  
