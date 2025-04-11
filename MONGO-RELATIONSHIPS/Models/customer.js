const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
.then(() => console.log("connection successful runing:"))
.catch((err)=> console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo")
}

const orderSchema = new Schema({
    item: String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order"
        },
    ],
});

customerSchema.pre("findOneAndDelete", async() => {
    console.log("PRE MIDDERWEARE:");    
});

customerSchema.post("findOneAndDelete", async () => {
    console.log("POST MIDDERWEARE: ");
    
});


const Order = mongoose.model("Order",orderSchema);
const Customer = mongoose.model("Customer",customerSchema);

const findCustomer = async () => { // populate
    let result = await Customer.find({}).populate("orders");
    console.log(result[0]);
};
// findCustomer();

const addCust = async () => {
    let newCust = new Customer({
        name: "sumit amit",
    });

    let newOrder = new Order({
        item: "pizza",
        price: 250
    });

    newCust.orders.push(newOrder);

    await newOrder.save();
    await newCust.save();
    console.log("added new customor");
    
};

const delCust = async () => {
    let data = await Customer.findByIdAndDelete("67bc85ba68b2a8e72b15c90d")
    console.log(data);
    

}
delCust();




// addCust();

// const addCustomer = async () => {
    // let cust1 = new Customer({
    //     name: "Sumit Kumar",
    //     orders: [],
    // });

    // let order1 = await Order.findOne({item: "Somosa"});
    // let order2 = await Order.findOne({item: "Chips"});

    // cust1.orders.push(order1);
    // cust1.orders.push(order2);

    // let res = await cust1.save();
    // console.log(res);
    
    // let result = await Customer.find({});
    // console.log(result);
    

// };

// const Addorder = async () => {
//     let reslte = await Order.insertMany([
//         {item: "Somosa", price: 12},
//         {item: "Chips", price: 10},
//         {item: "Chocolate", price: 50},
//     ]);
//     console.log(reslte);
    
// };

// Addorder();
// addCustomer();