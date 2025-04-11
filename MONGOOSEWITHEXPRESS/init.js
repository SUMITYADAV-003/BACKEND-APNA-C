const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
.then(() => {
    console.log("connection successful:");
    
})
.catch((err) => {
    console.log(err);
    
});

async function main(){
   await mongoose.connect('mongodb://127.0.0.1:27017/fackwhatsapp');
}

let chats = [
    {
        from: "neha",
        to : "preeti",
        msg: "Hello how are you can you send yo",
        created_at: new Date(),
    },
    {
        from: "sumit",
        to : "amit",
        msg: "Hello how are you can yohello  python thore notes",
        created_at: new Date(),
    },
    {
        from: "mithun",
        to : "golu",
        msg: "Hello how are your are you okay ",
        created_at: new Date(),
    },
    {
        from: "nirja bhaiya",
        to : "neya didi",
        msg: "both are good bro and sis",
        created_at: new Date(),
    },
];

Chat.insertMany(chats)
.then((res) => {
    console.log(res);    
})
.catch((err) => {
    console.log(err);
});
