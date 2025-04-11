const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({extended : true}));
app.use(express.json());


app.get("/register", (req,res) =>{
    res.send("Get request working fine:");
});
app.post("/register", (req,res) =>{
    console.log(req.body);
    
    res.send("post request working fine:");
});




app.listen(port,  () => {
    console.log(`Server runing fine ${port}`);
    
})
    
