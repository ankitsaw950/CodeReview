const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
const aiRoutes = require('./routes/ai.routes')

app.get('/' ,(req, res)=>{
    res.send('Hello, Ankit!')
})

app.use('/ai',aiRoutes)

module.exports = app
