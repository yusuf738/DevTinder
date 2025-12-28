const express = require('express');

const app = express();

app.use("/", (req, res) => {
    res.send("hey this is home pages");
})

app.use('/hello', (req, res) => {
    res.send("hey this is dashboard");
})

app.use('/test', (req, res) => {
    res.send("hey this is test page");
})

app.listen(7777, () => {
    console.log("server connected on 7777")
})