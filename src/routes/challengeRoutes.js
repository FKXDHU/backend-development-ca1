const express = require('express')
const router = express.Router()

const controller = require('../controllers/challengeController')
const controllerCompletion = require('../controllers/completionController')

router.get('/', controller.readAllChallenge)
router.post('/', controller.createNewChallenge,controller.readChallengeById)

router.put('/:id', controller.validate, controller.updateChallengeById, controller.readChallengeById)
router.delete('/:id', controller.deleteChallengeById)

// completion
router.get('/:id', controllerCompletion.getCompletionById)
router.post('/:id', controllerCompletion.createCompletion, controllerCompletion.validate, controllerCompletion.insertCompletion)
module.exports = router


