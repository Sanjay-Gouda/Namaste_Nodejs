const express = require('express')
const connectDB = require('./config/Database') // Import the database connection
const cookieParser = require('cookie-parser')
const app = express() // express server instance

require("dotenv").config(); // Load environment variables from .env file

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
app.use(cookieParser()) // Middleware to parse cookies

app.use('/api',router)





