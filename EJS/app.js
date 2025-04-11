const express = require("express");
const app = express();
const path = require("path");
const  port = 3000;


app.use(express.static(path.join(__dirname, "public")))
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "/views"))

app.get("/",(req,res) =>{
    res.render("home");
});

app.get("/hello",(req,res) =>{
    res.render("home");
});
app.get("/ig/:username",(req,res) =>{
    let {username} = req.params;
    const instData = require("./data.json");
    const data = instData[username];
    if(data){
        res.render("instgram", {data})
    } else {
        res.send("This Data is not Your Database:");
    }
    
    
    
   
    
});

app.get("/rolldic",(req,res) =>{
    res.render("Rolldice");
});















app.listen(port, ()=>{
    console.log(`My server is runing My port Number is >--< ${port}`);
    
});
