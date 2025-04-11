const express  = require("express");
const app = express();
const cookieParser = require('cookie-parser')
const port = 3005;
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// app.use(cookieParser());

// app.get("/greet", (req,res) => {
//     let {name = "anonymous"} = req.cookies;
//     res.send(`hi My >> ${name}`);
// })

// app.get("/getcookies",(req,res) => {
//     res.cookie("greet", "hello how are you");
//     res.cookie("medein", "india");
//     res.send("sent you some cookies:");

// });
const sessionoptions = {
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,

};

app.use(session(sessionoptions));
app.use(flash());

app.use((req,res,next) => {
    res.locals.messages = req.flash("success")
    res.locals.errorMsg = req.flash("error")
    
});

app.get("/register",(req,res) => {
    let {name = "GOD"} = req.query;
    req.session.name = name;

    if(name === "GOD"){
        req.flash("error", "user are not register");

    } else {
        req.flash("success", "user register successfully:");
    }
    console.log(req.session.name);
    res.redirect("/hello");
   
});

app.get("/hello", (req,res) => {
    res.render("page.ejs", {name: req.session.name});
});


// app.get("/request", (req,res) => {

//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count = 1
//     }
//     res.send(`Your session by defalt is ${req.session.count}`);
// })


app.get("/", (req,res)=> {
    res.send("Hi I am root:");
});

app.listen(port,() => {
    console.log(`server is listing to  ${port}`);
});