const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
.then(() => console.log("connection succesful :"))
.catch((err) => console.log(err));

async function main() {
   await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const UserSchema = new Schema({
    username: String,
    email: String
});

const PostSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

const User = mongoose.model("User", UserSchema);
const Post = mongoose.model("Post", PostSchema);

const addData = async() => {
    let user = await User.findOne({username: "sumit kumar"});

    let post2 = new Post({
        content: "Hello bye bye worlde",
        likes: 100,
    });

    post2.user = user;
    await post2.save();

    
}
addData();