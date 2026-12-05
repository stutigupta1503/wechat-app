const express = require('express')
const app = express();
const mongoose = require('mongoose');
const path = require('path')
const Chat = require('./models/chat.js')

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.use(express.static(path.join(__dirname, "public")))

main()
    .then(() => console.log("Connection successfull"))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wechat");
}

// let Chat1 = new Chat({
//     from: "Ritvi",
//     to: "Stuti",
//     msg: "Hello, How are you?",
//     created_at: new Date(),
// });

// Chat1.save()
//     .then((res) => {console.log(res)})
//     .catch((err) => {console.log(err)})

app.get("/", (req, res) => {
    res.send("Root is working...");
})

// Index Route
app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", {chats});
})

app.listen('8080', () => {
    console.log("Server is listening on port 8080");
})