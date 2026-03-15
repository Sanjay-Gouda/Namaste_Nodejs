const mangoose = require('mongoose')
const validator = require('validator')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const MY_SECRET_TOKEN = process.env.JWT_SECRET

const userSchema = new mangoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:2,
        maxLength:50,
        trim:true //remove whitespace
        
    },
    lastName:{
        type:String,
        minLength:2,
        maxLength:50,
        trim:true //remove whitespace
    },
    email:{
        type:String,
        unique:true,
        lowercase:true,
        required:true,
        trim:true ,//remove whitespace
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error('Invalid email address')
            }
        }
    },
    password:{
        type:String,
        required:true,
        validate: {
            validator:function(value){
                return /^(?=.*[a-zA-Z0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/.test(value)
            },
            message:'Password must be at least 6 characters long and contain at least one letter, one number, and one special character'
        }
    },
    photoUrl:{
        type:String,
        default:'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png'
    },
    about:{
        type:String,
        default:'This is my description'
    },
    age:{
        type:Number,
    },
    gender:{
        type:String,
        validate(value){
            if(!['male','female','other'].includes(value)){
                throw new Error('Invalid gender')
            }
        }
    },
    skills:{
        type:[String],
        default:[]
    },
    
},
{timestamps:true})


userSchema.methods.generateJWTToken = function(){

    const user = this;

    const token =  jwt.sign({_id:user._id},MY_SECRET_TOKEN,{
        expiresIn:'1h'
    })
    return token
}

userSchema.methods.validatePassword = async function(userEnteredPassword){
    const user = this;
    const hashedPassword = user.password;   
    return await bcrypt.compare(userEnteredPassword,hashedPassword)
}


const User = mangoose.model('User',userSchema)

module.exports = User