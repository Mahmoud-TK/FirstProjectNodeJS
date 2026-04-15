const express = require("express")

const app = express()
app.use(express.json())

const mongoose = require("mongoose");

const Article = require("./models/Articles")

mongoose
  .connect("mongodb://mahmoud:123@ac-tzetdgi-shard-00-00.ja30qk4.mongodb.net:27017,ac-tzetdgi-shard-00-01.ja30qk4.mongodb.net:27017,ac-tzetdgi-shard-00-02.ja30qk4.mongodb.net:27017/?ssl=true&replicaSet=atlas-ybhgb3-shard-0&authSource=admin&appName=Cluster0")
  .then(() => {
    console.log("connected successfully");
  })
  .catch((error) => {
    console.log("error with connecting with the DB ", error);
  });
app.get('/hello',(req,res)=>{
    res.send("Hello World")
 
}
)
app.get('/numbers',(req,res)=>{
    let num = ""
    //let num = []
    for (let i = 1; i <= 100; i++) {
        num+=(i + ' - ')
        //num.push(i)
    }
    res.send("The Numbers are: " + num)
})
//path Parameters
app.get('/findSummation/:num1/:num2',(req,res)=>{
    const params = req.params
    const num1 = params.num1
    const num2 = params.num2
    const total = Number(num1) + Number(num2)
    //res.send(`The Summation = ${total}`)


})
//responde HTML file
app.get('/printhtml',(req,res)=>{

    let num = ""
    for (let i = 1; i <= 100; i++) {
        num+=(i + ' - ')       
    }

    //res.send("<h1>Hello World</h1>")
    //res.sendFile(__dirname + '/views/numbers.html')   
    res.render("numbers.ejs",{
        name: "Mahmoud",
        num:num
    })
})
//body Parameter or qyery parameter
app.get('/sayHello',(req,res)=>{
    // console.log(req.body)
    // console.log(req.query)
    // res.send(`My name is ${req.body.name} and i have ${req.query.age} years old`)
    res.json({
        name:req.body.name
    })

})

app.put('/test',(req,res)=>{
    res.send("you visited test")
})
app.get('/',(req,res)=>{
    res.send("السلام عليكم")
})
app.delete('/deleteRequest',(req,res)=>{
    res.send("Visiting delete request")
})
app.post('/addComment',(req,res)=>{
    res.send("Request Post Add Comment")
})

// ====== ARTICLES ENDPOINTS =========
app.post('/articles',async (req,res)=>{
    // Create
    const newArticle = new Article()
    // newArticle.title = "my first Article"
    // newArticle.body = "My first body"
    // newArticle.numOfLikes =  100
    newArticle.title = req.body.title
    newArticle.body = req.body.body
    newArticle.numOfLikes =  0
    await newArticle.save()
    res.json(newArticle)
    
})

app.get("/articles",async(req,res)=>{
    const articles = await Article.find()
    res.json(articles)
    // res.json(await Article.find())
})
app.get("/articles/:id",async(req,res)=>{
    const params = req.params
    const article = await Article.findById(params.id)
    res.json(article)
    // res.json(await Article.find())
})
app.delete("/articles/:id",async(req,res)=>{
    const params = req.params
    const article = await Article.findByIdAndDelete(params.id)
    const articles = await Article.find()
    res.json({
        "Article Deleted":article,
        "All Articles":articles,
    })
    // res.json(await Article.find())
})

app.get("/showArticles",async(req,res)=>{
    const articles = await Article.find()
    res.render("articles.ejs",{
        allArticles:articles
    })
})
app.listen(3000,() => {
    console.log("I am listening in port 3000");
})