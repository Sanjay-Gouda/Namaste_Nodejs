const express = require('express')

const {signup,feeds,deleteUser,findUserById,updateUser} = require('../controller/controller')


const router = express.Router()


router.post("/signup",signup)
router.get("/feeds",feeds)
router.delete("/deleteUser/:id",deleteUser)
router.get("/user/:id",findUserById),
router.put("/updateUser/:id",updateUser)


module.exports = router
