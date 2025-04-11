const express = require("express");
const app = express();

app.get("/", function(req,res){
    res.send("hello i am root")
   
    
});

app.get("/:username/:id", (req,res) =>{
    let {username, id } = req.params;
    let htmlStr = `<h1>  welcome to the page of @${username} and My id is ${id} <h1>`
    res.send(htmlStr);
});
//how to create query string // how to acess and test it http://localhost:3000/search?q=apple&color=green
app.get("/search", (req,res) =>{
    let {q} = req.query;
    // console.log(req.query);
    if(!q) {
        res.send(`<h1> Nothing search </h1>`)
    }
    res.send(`<h1>search result for query ! ${q}</h1>`);

    
});

let port = 3000;
app.listen(port, (req,res) => {
    console.log("it working fine:",port);
    
});


























// app.get("*", (req,res)=>{
//     res.send("this path doesnt exit");
    
// });



// app.use((req,res) =>{
//     console.log("Request recive:"); // app.use listen every request
//     // res.send({name:"sumityadav",age:16,color:"currently black"});
//     let code = "<h1>Fruite</h1> <ul><li>apple</li><li>mangoes</li><li>Banana</li></ul>";
//     res.send(code);
    
// }) 