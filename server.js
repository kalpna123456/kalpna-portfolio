const express = require("express");
const  mongoose =  require ("mongoose");
const path = require("path");

const app = express();


app.use(express.urlencoded({extended:true}));

app.use(express.static("public"));
  // mongodb connect 
mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/?appName=Cluster0")
.then(()=>{
  console.log("mongodb connect");
})
.catch(()=>{
  console.log(err);
});
//Schema
const contactSchema = new mongoose.Schema({
  name: String,
  email:String,
  message:String,
});
// model 
const Contact =mongoose.model("Contact", contactSchema);

// home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// contact submit → redirect to resultContact page
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  // save in mongodb 
  await Contact.create({
    name,
    email,
    message
  });

  // thank this page 
  res.send(`
    <h1>thanks ${name}</h1>
    <p>your message have been submit.</p>

    `);
  });
  
// result page serve
app.get("/resultContact.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "resultContact.html"));
});

app.listen(9000, () => {
  console.log("Server running on http://localhost:9000");
});
