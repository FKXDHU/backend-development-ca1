const express = require('express')
const router = express.Router()

const controller = require('../controllers/petController')

router.get('/marketplace', controller.viewMarket);
router.post('/purchaseitem', controller.purchaseItem);
router.post('/gear/sell', controller.sellItem);
router.get('/users/:id/gear', controller.viewUserGear);
router.post('/battle', controller.battle);

router.post('/:id', controller.addNewPet)
router.get('/:id', controller.getAllPetsByUser)
router.put('/:id/:action', controller.interact)
router.post('/:id/levelup', controller.levelUp);


module.exports = router
