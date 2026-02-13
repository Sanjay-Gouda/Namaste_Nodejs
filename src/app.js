const express = require('express')

const app = express() // express server instance

app.use("/test",(req,res)=>{
    res.send('Hello from server nodemon')
    console.log('Hello from Server ')
})

app.listen( 8000,()=>{
    console.log('Server is listening at port 8000')
})