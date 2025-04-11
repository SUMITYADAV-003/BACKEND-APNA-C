const express = require("express")
const app = express();
const port = 3000;
const ExpressError = require("./ExpressError");


// app.use((req,res,next) => {
//     console.log("This is fist middlewear: ");
//     return next();
// });
// app.use((req,res,next) => {
//     console.log("This is second middlewear: ");
//     return next();
// });

//creatr utility Middleware
// logger morgan
app.use((req,res,next) => {
    req.time = new Date(Date.now());
    console.log(req.method, req.path, req.hostname, req.time );
    return next();   
});

const token =  (req,res,next) => {
    let {token} = req.query; // how to acces quire data in fornt to backend = (http://localhost:3000/api?token=givedata)
    if(token === "givedata"){
        next();
    }
    throw new ExpressError(401, "ACCESE DENIeD!");

};
app.get("/admin", (req,res) => {
    throw new ExpressError(403, "Access to admin is forbidden:");
})

app.use("/api", token, (req,res) => {
    let data = "this is my own website:";
    res.send(data);
    
});
app.get("/err",(req,res) => {
    abcd = abcd;
});
app.use((err,req,res,next) => {
    console.log("THis is fist normal middlewear handler--------------------->");
    next(err);
});
app.use((err,req,res,next) => {
    console.log("THis is fist normal 2------- middlewear handler--------------------->");
    next(err);
    

});
// crete a error contorl

// wite error handele middlewer
//-----------------------------------

app.use((err,req,res,next) => {
    let {status, message} = err;
    res.status(status).send(message);
    console.log("---------ERROR-----------");
    res.send(err);
});


app.get("/", (req,res) => {
    res.send("Helo i am root: ");
});
app.get("/listing", (req,res) => {
    res.send("Hello i am Listing route:");
});

app.use((req,res,next)=> {
    res.send("page not found");  
});

app.listen(port,() => {
    console.log("servre working fine and port number is : ",port );
});
