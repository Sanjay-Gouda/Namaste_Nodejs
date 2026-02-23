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

/* I want to make sure that every route that starts with /admin must be authenticated and that's where middleware comes into the picture */

app.get("/admin/login",(req,res)=>{

    res.send({
        message:'Admin login successful'
    })

    console.log('Admin login successful')
    
})


app.use("/admin",adminMiddleware) // Apply the admin middleware to all routes that start with /admin

app.post("/admin/createUser",(req,res)=>{
    res.send({
        message:'User created successfully'
    })
})

app.get("/admin/getUser",(req,res)=>{
    res.send({
        name:'John Doe',
        age:30,
        email:'john.doe@example.com'
    })
})





app.listen( 8000,()=>{
    console.log('Server is listening at port 8000')
})