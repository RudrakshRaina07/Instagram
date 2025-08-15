const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

const { v4 : uuidv4 } = require("uuid");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

const port = 8080;

let posts = [
    {
        id: uuidv4(),
        username: "Maine Coon",
        img : "https://plus.unsplash.com/premium_photo-1677545182067-26ac518ef64f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        caption: "meow meow meow......"
    },
    {
        id: uuidv4(),
        username: "German Shepherd",
        img: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZG9nc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        caption: "Can i get a bone"
    }
]

app.get("/posts", (req,res) =>{
    res.render("index.ejs", {posts});
})

app.get("/posts/new",(req,res) => {
    res.render("new.ejs");
})

app.post("/posts", (req,res) => {
    let {username, img, caption} = req.body;
    let id = uuidv4();
    console.log(img);
    res.redirect("/posts");
})

app.get("/posts/:id", (req,res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", {post});
})

app.get("/posts/:id/edit",(req,res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", {post});
})

app.patch("/posts/:id",(req,res) => {
    let newCaption = req.body.caption;
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    post.caption = newCaption;
    res.redirect("/posts");
})

app.delete("/posts/:id", (req,res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
})

app.listen(port, () =>{
    console.log("app is listening on ", port);
})