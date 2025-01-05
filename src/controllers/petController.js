const model = require('../models/petModel')

module.exports.getAllPetsByUser = (req, res) => {
    const callback = (error, results) => {
        if (error) {
            console.error("Error getAllPetsByUser:", error)
            res.status(500).json(error)
        } else {
            res.status(200).json(results)
        }
    }
    model.selectPetsByUserId(req.params.id, callback)
}

module.exports.addNewPet = (req,res) =>{
    const cost = 5;
    let remainingSkillPoints = 0;

    function getRandomBreed() {
        const breeds = [
            { type: 'Dog', rarity: 'Common' },
            { type: 'Cat', rarity: 'Rare' },
            { type: 'Bird', rarity: 'Epic' },
            { type: 'Rabbit', rarity: 'Common' },
            { type: 'Hamster', rarity: 'Common' },
            { type: 'Fish', rarity: 'Common' },
            { type: 'Turtle', rarity: 'Rare' },
            { type: 'Lizard', rarity: 'Rare' },
            { type: 'Snake', rarity: 'Epic' },
            { type: 'Dragon', rarity: 'Legendary' }
        ];
        const isDragon = Math.random() < 0.01;
        if (isDragon) {
            return { type: 'Dragon', rarity: 'Legendary' };
        } else {
            const breedsWithoutDragon = breeds.filter(breed => breed.type !== 'Dragon');
            const randomIndex = Math.floor(Math.random() * breedsWithoutDragon.length);
            const selectedBreed = breedsWithoutDragon[randomIndex];
            return { type: selectedBreed.type, rarity: selectedBreed.rarity };
        }
    }

    const { type: petType, rarity: petRarity } = getRandomBreed();

    const callbackCreatePet = (error, results) => {
        if (error) {
            console.error("Error creating pet:", error);
            res.status(500).json(error);
        } else {
            res.status(201).json({
                message: "New pet adopted successfully",
                pet_id: results.insertId,
                pet_type: petType,
                pet_rarity: petRarity,
                remainingSkillPoints: remainingSkillPoints
            });
        }
    };

    const callbackDeduct = (error, results) => {
        if (error) {
            console.error("Error deducting skill points:", error);
            res.status(500).json(error);
        } else {
            const pet = {
                user_id: req.params.id,
                breed: petType,
                rarity: petRarity,
                level: 1,
                experience: 0,
                energy: 100,
                hunger: 0,
                happiness: 100,
            };
            model.insertPet(pet, callbackCreatePet);
        }
    };

    const callbackValidate = (error, points) => {
        if (error) {
            console.error("Error checking skill points:", error);
            res.status(500).json(error);
        } else {
            if (points < cost) {
                res.status(400).json({ message: "Not enough skill points to adopt a pet" });
            } else {
                remainingSkillPoints = points - cost;
                model.deduct(req.params.id, cost, callbackDeduct);
            }
        }
    };

    model.getSkillPointsByUserId(req.params.id, callbackValidate);
}

module.exports.interact = (req,res) => {
    const cost = req.params.action === 'feed' ? 1 : req.params.action === 'play' ? 2 : 3
    let point = 0
    const callbackInt = (error,results) =>{
        if(error){
            console.error(`Error in action:`, error);
            res.status(500).json(error);
        }else{
            res.status(200).json({ message: `${req.params.action} pet successfully`, remainingSkillPoints: point})
        }
    }

    const callbackdeduct = (error,results) =>{
        if(error){
            console.error("Error deducting skill points:",error)
            res.status(500).json(error)
        } else{
            model.interactWPet(req.params.id,req.params.action,callbackInt)
        }
    }

    const callbackValidate = (error,points,user) => {
        if(error){
            console.error("Error checking skill points:", error);
            res.status(500).json(error);
        }else{
            if(points < cost){
                res.status(400).json({ message: "Not enough skill points" })
            }else{
                point = points - cost
                model.deduct(user,cost,callbackdeduct)
            }
        }
    }

    model.getSkillPointsById(req.params.id,callbackValidate)
}

module.exports.viewMarket = (req, res) => {
    const callback = (error, results) => {
        if (error) {
            res.status(500).json(error);
        } else {
            const availableItems = results.filter(item => item.equipped_to === null);
            res.status(200).json(availableItems);
        }
    };
    model.getMarket(callback);
};

module.exports.purchaseItem = (req, res) => {
    const { userId, petId, gearId } = req.body;
    const cost = 50;

    const callbackCheckItemOwnership = (error, results) => {
        if (error) {
            res.status(500).json(error);
        } else if (results.owned) {
            res.status(400).json({ message: "This item is currently owned by another user." });
        } else {
            model.getSkillPointsById(petId, callbackValidatePointsAndOwnership);
        }
    };

    const callbackValidatePointsAndOwnership = (error, points, petOwnerId) => {
        if (error) {
            res.status(500).json(error);
        } else if (petOwnerId !== userId) {
            res.status(400).json({ message: "User does not own this pet." });
        } else if (points < cost) {
            res.status(400).json({ message: "Not enough skill points." });
        } else {
            model.deduct(userId, cost, callbackDeduct);
        }
    };

    const callbackDeduct = (error) => {
        if (error) {
            res.status(500).json(error);
        } else {
            model.equipGearToPet(gearId, petId, callbackEquip);
        }
    };

    const callbackEquip = (error) => {
        if (error) {
            res.status(500).json(error);
        } else {
            model.purchaseItem(userId, petId, gearId, cost, callbackLog);
        }
    };

    const callbackLog = (error) => {
        if (error) {
            res.status(500).json(error);
        } else {
            res.status(200).json({ message: "Item purchased and equipped successfully." });
        }
    };

    model.checkItemOwnership(gearId, callbackCheckItemOwnership);
};

module.exports.viewUserGear = (req, res) => {
    const userId = req.params.id;
    const callback = (error, results) => {
        if (error) {
            res.status(500).json(error);
        } else {
            res.status(200).json(results);
        }
    };
    model.getUserGear(userId, callback);
};


module.exports.sellItem = (req, res) => {
    const { userId, gearId } = req.body;
    const refundRate = 0.8;
    let refundAmount = 0;

    const callbackGetPurchaseDetails = (error, results) => {
        if (error) {
            console.error("Error fetching purchase details:", error);
            res.status(500).json(error);
        } else if (results.length === 0) {
            res.status(400).json({ message: "Item not owned by user" });
        } else {
            const purchaseCost = results[0].skillPointsSpent;
            refundAmount = Math.floor(purchaseCost * refundRate);
            model.refundSkillPoints(userId, refundAmount, callbackRefund);
        }
    };

    const callbackRefund = (error) => {
        if (error) {
            console.error("Error refunding skill points:", error);
            res.status(500).json(error);
        } else {
            model.releaseGear(gearId, callbackRelease);
        }
    };

    const callbackRelease = (error) => {
        if (error) {
            console.error("Error releasing gear:", error);
            res.status(500).json(error);
        } else {
            model.logSellTransaction(userId, gearId, refundAmount, callbackLog);
        }
    };

    const callbackLog = (error) => {
        if (error) {
            console.error("Error logging transaction:", error);
            res.status(500).json(error);
        } else {
            res.status(200).json({ message: "Item sold back to marketplace successfully", skillPointsEarned: refundAmount });
        }
    };

    model.getPurchaseDetails(userId, gearId, callbackGetPurchaseDetails);
};

module.exports.levelUp = (req, res) => {
    const { id: petId } = req.params;

    if (!petId || isNaN(Number(petId))) {
        return res.status(400).json({ message: "Invalid pet ID" });
    }

    const callbackGetPet = (error, pet) => {
        if (error) {
            return res.status(500).json(error);
        }
        if (!pet) {
            return res.status(404).json({ message: "Pet not found" });
        }

        const level = Number(pet.level);
        const experience = Number(pet.experience);

        if (isNaN(level) || isNaN(experience)) {
            return res.status(500).json({ message: "Pet data is incomplete or invalid" });
        }

        const xpThreshold = level * 100;

        if (experience >= xpThreshold) {
            model.levelUpPet(petId, callbackLevelUp);
        } else {
            const xpNeeded = xpThreshold - experience;
            res.status(400).json({ message: "Not enough experience to level up", experienceNeeded: xpNeeded });
        }
    };

    const callbackLevelUp = (error) => {
        if (error) {
            res.status(500).json(error);
        } else {
            res.status(200).json({ message: "Pet leveled up successfully!" });
        }
    };

    model.getPetById(petId, callbackGetPet);
};

module.exports.battle = (req, res) => {
    const { pet1Id, pet2Id } = req.body;

    if (!pet1Id || !pet2Id || isNaN(Number(pet1Id)) || isNaN(Number(pet2Id))) {
        return res.status(400).json({ message: "Invalid pet IDs" });
    }

    const callbackGetPets = (error, pets) => {
        if (error) {
            res.status(500).json(error);
        } else if (pets.length !== 2) {
            res.status(404).json({ message: "One or both pets not found" });
        } else {
            const winner = Math.random() < 0.5 ? pets[0] : pets[1];
            model.logBattle(pet1Id, pet2Id, winner.pet_id, (logError) =>
                callbackLogBattle(logError, winner)
            );
        }
    };

    const callbackLogBattle = (error, winner) => {
        if (error) {
            res.status(500).json(error);
        } else {
            model.addPetXP(winner.pet_id, 50, (xpError) =>
                callbackAddXP(xpError, winner)
            );
        }
    };

    const callbackAddXP = (error, winner) => {
        if (error) {
            res.status(500).json(error);
        } else {
            res.status(200).json({
                message: "Battle completed successfully!",
                winner: winner.pet_id,
            });
        }
    };

    model.getPetsByIds([pet1Id, pet2Id], callbackGetPets);
};
