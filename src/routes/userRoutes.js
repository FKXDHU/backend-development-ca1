const express = require('express')
const router = express.Router()

const controller = require('../controllers/userController')

router.get('/', controller.readAllUser)
router.post('/', controller.validate, controller.createNewUser, controller.readUserById)

router.get('/:id', controller.readUserById)
router.put('/:id', controller.validate, controller.updateUserById, controller.readUserById)
module.exports = router