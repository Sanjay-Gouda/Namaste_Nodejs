const express = require('express')
const connectDB = require('./config/Database') // Import the database connection
const app = express() // express server instance

const router = require('./routes/routes') // Import the routes



connectDB().then(()=>{
    console.log('Database connected successfully')
    app.listen( 8000,()=>{
    console.log('Server is listening at port 8000')
})
}).catch((err)=>{
    console.error('Error connecting to database',err)
})

app.use(express.json()) // Middleware to parse JSON request bodies

app.use('/api',router)





