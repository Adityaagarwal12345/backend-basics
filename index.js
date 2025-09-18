require('dotenv').config()
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Aditya! Backend chal gaya 🚀");
});
app.get("/twitter",(req,res)=>{
    res.send("web dev ka backend dev")
});
const port = 3000; // dotenv ka jhanjhat nahi
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${port}`);
});
