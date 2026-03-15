const express = require('express')

const {signup,feeds,deleteUser,findUserById,updateUser,login} = require('../controller/controller')
const { authMiddleware } = require('../middlewares/admin')


const router = express.Router()


router.post("/signup",signup)
router.post("/login",login)
router.get("/feeds", feeds)
router.delete("/deleteUser/:id",authMiddleware,deleteUser)
router.get("/user/:id",authMiddleware,findUserById),
router.put("/updateUser/:id",authMiddleware,updateUser)


module.exports = router
