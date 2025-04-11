const mongoose = require('mongoose');  // SETUP CONNECTION WITH MONGO AND USING MONGOOSE PACKEGE WITH BACKEND DATABASE.
mongoose.connect

main()
.then(() => {
    console.log("connection successful:");
    
})
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
    
}
const UserShema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("User", UserShema);

// User.findById('67aaf46de3a4d4b74b00c0a5')
// .then((res) => {
//     // console.log(res[0]);
//     // console.log(res[0].name);
//     console.log(res);
    
// })

User.findOneAndDelete({age: {$gt : 5}}).then((res) => {
    console.log(res);
    
});


// User.findByIdAndUpdate( {name: "elvice"}, {age: 40}, {new: true})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
    
// })


// User.insertMany([
//     {name: "tony", email:"tony@gmail.com", age: 32},
//     {name: "spiderman", email:"sapidretony@gmail.com", age: 21},
//     {name: "yadav elvic", email:"elvicyadav@gmail.com", age: 28},
// ]).then((res) => {
//     console.log(res);
    
// })
// .catch((err) => {
//     console.log(err);
    
// })


// const user2 = new User({ // THIS IS EXAMPLE OF INSERTONE DATA AT A TIME IN MONGOES
//     name: "amit",
//     emil: "amit@gmail.com",
//     age: 21,
// });

// user2
// .save()
// .then((res) => {
//     console.log(res);
    
// })
// .catch((err) => {
//     console.log(err);
    
// });