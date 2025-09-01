const express = require('express')
const app = express()

const port = 3000

// app.use("/", (req, res) => {
//     console.log("request received")
//     res.send("Hello World")
// })

// app.get('/', (req, res) => {
//     console.log("request received")
//     res.send("Hello World")
// })

app.listen(port, (req, res) => {
    console.log(`Server is running on port ${port}`)
})

// app.get('/apple', (req, res) => {
//     res.send("you are on apple page")
// })

// app.get('*', (req, res) => {
//     res.send("404 Not Found")
// })

// app.get('/:fruits', (req, res) => {
//     res.send(`You are on ${req.params.fruits} page`)
// })

app.get('/search', (req, res) => {
    console.log(req.query)
    res.send(`You are searching for ${req.query.q}`)
})

