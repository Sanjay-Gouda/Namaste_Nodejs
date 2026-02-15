const express = require('express')

const app = express() // express server instance

app.get("/test",(req,res)=>{
    res.send({
        name:'John Doe',
        age:30,
        email:'test@example.com'
    })
    console.log('Hello from Server ')
})

app.post("/test",(req,res)=>{
    res.send({
        message:'Data received successfully'
    })
    console.log('Data received from client')

})

app.listen( 8000,()=>{
    console.log('Server is listening at port 8000')
})