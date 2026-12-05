const mongoose = require('mongoose');
const Chat = require('./models/chat.js');
main()
    .then(() => console.log("Connection successfull"))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wechat");
}

let allChats = [
    {
    from: "Stuti",
    to: "Vrinda",
    msg: "Send me the notes for exam",
    created_at: new Date(),
    },
    {
    from: "Suhani",
    to: "Vrinda",
    msg: "I'm not going to college today",
    created_at: new Date(),
    },
    {
    from: "Ritvi",
    to: "Diya",
    msg: "Hello, How are you?",
    created_at: new Date(),
    },
    {
    from: "Vrinda",
    to: "Ritvi",
    msg: "You are so sweet",
    created_at: new Date(),
    }
];
Chat.insertMany(allChats);