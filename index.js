import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  const data = {
    title: "EJS Tags",
    seconds: new Date().getSeconds(),
    items: ["apple", "banana", "cherry"],
    htmlContent: "<em>This is the example of text</em>",
  };
  res.render("index2.ejs", data);
});

app.listen(3000, () => {
  console.log(`El server está corriendo en el port ${port}`);
});
