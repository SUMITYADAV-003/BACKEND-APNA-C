const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js")
const methodOverride = require('method-override');
const ExpressError = require("./ExpressError.js");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));



main()
.then(() => {
    console.log("connection succesful");
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


//Index route
app.get("/chats", async (req,res) => {
    let chats = await Chat.find({});
    // console.log(chats);
    res.render("index.ejs", {chats});
    
})

// create new Route
app.get("/chats/new", (req,res) => {
    throw new ExpressError(404, "page not found:");
    res.render("new.ejs");
})

// create Route
app.post("/chats", (req,res) => {
    let {from, msg, to } = req.body;

    let newChate = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    newChate.save()
    .then((res) => {
        console.log("chat was save ",res );
        
    })
    .catch((err) =>{
        console.log(err);
        
    })
   
    res.redirect("/chats");
});

// asyncfunction wrap
function asyncwrap(fn){
    return function (req,res,next){
        fn(req,res,next) .catch((err) => next(err));
    }
}
// new - show Route
app.get("/chats/:id", asyncwrap(async (req,res,next) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat) {
        next( new ExpressError(404, "chat not found:"));
    }
    res.render("edit.ejs", {chat});
}));
//this is edit route
app.get("/chats/:id/edite", async (req,res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
});
// update route
app.put("/chats/:id", async (req,res) => {
    let {id} = req.params;
    let {msg:newMsg} = req.body;
    console.log(newMsg);
    
    let UpdateMsg = await Chat.findByIdAndUpdate(id, { msg:newMsg }, {runValidators: true, new : true});
    console.log(UpdateMsg);
    res.redirect("/Chat");
});
app.delete("/chats/:id", async (req,res) => {
    try {
        let {id} = req.params;
        let deleteChat = await Chat.findByIdAndDelete(id);
        console.log(deleteChat);
        res.redirect("/chats");

    }
    catch(err){
        next(err);
    }
   
});
app.use((err,req,res,next ) => {
    console.log(err.name);
    next(err);
    
})

// this error handling middlewear
app.use((err,req,res,next) => {
    let {status = 500, message = "Show Error Occurence"} = err;
    res.status(status).send(message);

})




















app.listen(8080, () => {
    console.log("server is listening on port  8080");
    
})