
// import User from '../model/User' // Import the User model

const User = require('../models/user')


const signup = async (req,res)=>{
    const {firstName,lastName,email,password,age,gender} = req.body

        /* create a new instance of User Modal */
        const newUser = new User({
            firstName:firstName,
            lastName:lastName,
            email:email,
            password:password,
            age:age,
            gender:gender
        })

    // Here you would typically save the user data to the database
    // For demonstration, we will just send a success response

    newUser.save().then(()=>{

        res.status(201).send({
            status:'success',
            message:'User created successfully'
        })
    }).catch((err)=>{
        console.error('Error creating user',err)
        res.status(500).send({
            status:'error',
            message:'Error creating user'
        })
    })
    
}

const feeds = async (req,res)=>{
    
    try{
        const allUsers = await User.find() // Fetch all users from the database
        res.status(200).send({
        status:'success',
        data:allUsers
    })
    }catch(err){
        res.status(500).send({
            status:'error',
            message:'Error fetching users'
        })
    }
}

const deleteUser =async (req,res)=>{
    try{
        const userId = req.params.id
        await User.findByIdAndDelete(userId) // Delete the user with the given ID from the database
        res.status(200).send({
            status:'success',
            message:'User deleted successfully'
        })

    }catch(err){
        res.status(500).send({
            status:'error',
            message:'Error deleting user'
        })
    }
}

const findUserById = async (req,res)=>{
    try{
        const user = await User.findById(req.params.id)
        res.status(200).send({
            status:'success',
            data:user
        })
    }catch(err){
        res.status(500).send({
            status:'error',
            message:'Error fetching user'
        })
    }
}

const updateUser = async(req,res)=>{
    try{
        const userId = req.params.id
        const updatedData =req.body
        const updatedUser = await User.findByIdAndUpdate(userId,updatedData)

        res.status(200).send({
            status:'success',
            data:updatedUser
        })
    }catch(err){
        res.status(500).send({
            status:'error',
            message:'Error updating user'
        })
    }
}


module.exports = {
    signup,
    feeds,
    deleteUser,
    findUserById,
    updateUser
}