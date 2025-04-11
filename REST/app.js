// const { log } = require("console");
// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// const {v4: uuidv4} = require("uuid");
// const methodOverride = require('method-override')


// app.use(express.urlencoded({extended : true}));
// app.use(methodOverride("_method"));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));


// let posts =  [
//     {
//         id: uuidv4(),
//         username : "sumit",
//         content: "i love coding ",

//     },
//     {
//         id: uuidv4(),
//         username : "amit",
//         content: "i love Trading ",

//     },
//     {
//         id: uuidv4(),
//         username : "mithun",
//         content: "i love money and girl also bhaibhi ",

//     },
    
// ];

// app.get("/", (req,res) => {
//     res.render("idx", {posts});
// });

// app.get("/posts/new", (req,res) => {
//    res.render("new")
   
// });

// app.post("/posts",(req,res) =>{
//     let {username, content} = req.body;
//     let id = uuidv4();
//     posts.push({username, content,id});
//     res.redirect("/")
 
// });


// app.get("/posts/:id",(req,res) =>{
//     let {id} = req.params;
//     let post = posts.find((p) => id === p.id);
//     console.log(post);
//     res.render("show", {post});
// });

// app.patch("/posts/:id", (req,res) => {
//     let {id} = req.params;
//     let newContent = req.body.content;
//     let post = posts.find((p) => id === p.id);
//     post.content = newContent;
//     res.redirect("/");
   
    
//     res.send("Patch request working :")
// });

// app.get("/posts/:id/edit", (req,res) => {
//     let {id} = req.params;
//     let post = posts.find((p) => id === p.id);
//     res.render("edit",{post});
// })









// app.listen(port, () => {
//     console.log(`Listening the port no is ${port}`);
    
// }) 





