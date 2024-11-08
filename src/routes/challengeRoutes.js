const express = require('express')
const router = express.Router()

const controller = require('../controllers/challengeController')

router.post('/', controller.createNewChallenge,controller.readChallengeById)

module.exports = router