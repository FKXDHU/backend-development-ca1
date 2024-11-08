const express = require('express')
const router = express.Router()

const userRotuer = require('../routes/userRoutes')
const challnegerRouter = require('../routes/challengeRoutes')

router.use("/users", userRotuer)
router.use('/challenges', challnegerRouter)
module.exports = router
