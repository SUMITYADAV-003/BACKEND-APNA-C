const mongoose = require("mongoose");
mongoose.connect
main()
.then(() => {
    console.log("connection successful ");
    
})
.catch((err) => {
    console.log(err);
    
});

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amozon');
    
}

const BookSchema = new mongoose.Schema({
    tital : {
        type: String,
        required: true,
        maxLength: 20,

    },
    author : {
        type: String,
    },
    Price : {
        type: Number,
        min: [1,  "Price is too low for amazon selling:"],
    },
    discount: {
        default: 0,
        type: Number,
    },
    category: {
        enum: ["fiction", "non-fiction"]
    }
});

const Book = mongoose.model("Book", BookSchema);

Book.findByIdAndUpdate('67ab5661cb2ce8d98367ef8d', {Price: -100},{runValidators: true})
.then((res) =>{
    console.log(res);
    
})
.catch((err) => {
    console.log(err.errors.Price.properties.message);
    
})









// let book1 = new Book({
//     tital: "english XII",
//     Price: "1000",
//     author: "sumityadav",
//     category: "fiction",

// });

// book1
// .save()
// .then((res) => {
//     console.log(res);
    
// }) 
// .catch((err) => {
//     console.log(err);
    
// });