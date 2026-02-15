

const adminMiddleware = (req, res, next) => {
    console.log('Admin middleware executed')
    const token= "mysecrettoken"
    if(token === "mysecrettoken"){
        next()
    }else{
        res.status(401).send({
            message:'Unauthorized'
        })
    }
}

module.exports ={
    adminMiddleware
}