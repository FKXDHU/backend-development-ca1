const express = require('express')
const router = express.Router()

const userRotuer = require('../routes/userRoutes')
const challnegerRouter = require('../routes/challengeRoutes')
const petRouter = require('../routes/petRoutes')
router.use("/users", userRotuer)
router.use('/challenges', challnegerRouter)
router.use('/pets', petRouter)
module.exports = router
