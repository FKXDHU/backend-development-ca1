const express = require('express')
const router = express.Router()

const controller = require('../controllers/challengeController')
const controllerCompletion = require('../controllers/completionController')

router.get('/', controller.readAllChallenge)
router.post('/', controller.createNewChallenge,controller.readChallengeById)

router.get('/:id', controller.readChallengeById)
router.put('/:id', controller.validate, controller.updateChallengeById, controller.readChallengeById)
router.delete('/:id', controller.deleteChallengeById)

// completion

router.post('/:id/', controllerCompletion.getSkillpoints, controllerCompletion.createCompletion, controllerCompletion.readCompletionById)
module.exports = router