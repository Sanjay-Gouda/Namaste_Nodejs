const validator = require('validator')

const validateSignupData = (requestBody)=>{
    const {firstName,lastName,email,password} = requestBody

    if(!firstName || !lastName || !email || !password){
        return {
            isValid:false,
            message:'All fields are required'
        }
    }else if(!validator.isEmail(email)){
        return {
            isValid:false,
            message:'Invalid email address'
        }
    }else if(validator.isStrongPassword(password)){
        return {
            isValid:false,
            message:'Password must be at least 6 characters long and contain at least one letter, one number, and one special character'
        }
    }else{
        return {
            isValid:true,
            message:'Validation successful'
        }
    }
}

module.exports ={
    validateSignupData
}