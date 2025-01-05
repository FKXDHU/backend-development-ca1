const pool = require('../services/db');

module.exports.selectPetsByUserId = (data, callback) => {
    const SQLSTATEMENT = `SELECT * FROM Pets WHERE user_id = ?`;
    pool.query(SQLSTATEMENT, data, callback);
}

module.exports.insertPet = (pet, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO Pets (user_id, breed, rarity, level, experience, energy, hunger, happiness)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [pet.user_id,pet.breed,pet.rarity,pet.level,pet.experience,pet.energy,pet.hunger,pet.happiness];

    pool.query(SQLSTATEMENT, values, callback);
};

module.exports.getSkillPointsByUserId = (data,callback) =>{
    const cb = (error,results) => {
        if(error) return callback(error)
        const points = results[0]?.skillpoints || 0
        const user = results[0]?.user_id;
        callback(null,points,user)
    }

    const SQLSTATEMENT = `
    SELECT skillpoints 
    FROM User 
    WHERE user_id = ?`
    pool.query(SQLSTATEMENT,[data],cb)
}

module.exports.getSkillPointsById = (data,callback) =>{
    const cb = (error,results) => {
        if(error) return callback(error)
        const points = results[0]?.skillpoints || 0
        const user = results[0]?.user_id;
        callback(null,points,user)
    }

    const SQLSTATEMENT = `
    SELECT u.skillpoints, p.user_id
    FROM Pets p
    JOIN User u ON p.user_id = u.user_id
    WHERE p.pet_id = ? LIMIT 1`
    pool.query(SQLSTATEMENT,data,cb)
}

module.exports.deduct = (userId, cost, callback) => {
    const SQLSTATEMENT = `UPDATE User SET skillpoints = skillpoints - ? WHERE user_id = ?`;
    pool.query(SQLSTATEMENT, [cost, userId], callback);
};

module.exports.interactWPet = (petId, actionType, callback) => {
    let SQLSTATEMENT;
    if (actionType === 'feed') {
        SQLSTATEMENT = `UPDATE Pets SET hunger = hunger - 20, happiness = happiness + 10 WHERE pet_id = ?`;
    } else if (actionType === 'play') {
        SQLSTATEMENT = `UPDATE Pets SET happiness = happiness + 15, energy = energy - 10 WHERE pet_id = ?`;
    } else if (actionType === 'train') {
        SQLSTATEMENT = `UPDATE Pets SET energy = energy - 20, experience = experience + 10 WHERE pet_id = ?`;
    }
    pool.query(SQLSTATEMENT, [petId], callback);
};

module.exports.getMarket = (callback) => {
    const SQLSTATEMENT = 'SELECT * FROM Gear WHERE equipped_to IS NULL';
    pool.query(SQLSTATEMENT, callback);
};

module.exports.equipGearToPet = (gearId, petId, callback) => {
    const query = 'UPDATE Gear SET equipped_to = ? WHERE gear_id = ?';
    pool.query(query, [petId, gearId], callback);
};

module.exports.purchaseItem = (userId, petId, gearId, cost, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO TransactionLog (userId, petId, gearId, skillPointsSpent)
        VALUES (?, ?, ?, ?)`;
    pool.query(SQLSTATEMENT, [userId, petId, gearId, cost], callback);
};
module.exports.getUserItems = (userId, callback) => {
    const SQLSTATEMENT = `
        SELECT g.gear_id, g.type, g.stat_boost, g.rarity, g.equipped_to, t.purchaseDate
        FROM Gear g
        JOIN TransactionLog t ON g.gear_id = t.gearId
        WHERE t.userId = ?`;
    pool.query(SQLSTATEMENT, [userId], callback);
};

module.exports.checkItemOwnership = (gearId, callback) => {
    const SQLSTATEMENT = `
        SELECT equipped_to 
        FROM Gear 
        WHERE gear_id = ? LIMIT 1`;
    pool.query(SQLSTATEMENT, [gearId], (error, results) => {
        if (error) return callback(error);
        if (results[0]?.equipped_to !== null) {
            return callback(null, { owned: true });
        }
        callback(null, { owned: false });
    });
};
module.exports.getUserGear = (userId, callback) => {
    const SQLSTATEMENT = `
        SELECT 
            g.gear_id, 
            g.type, 
            g.stat_boost, 
            g.rarity, 
            t.purchaseDate
        FROM Gear g
        JOIN TransactionLog t ON g.gear_id = t.gearId
        WHERE t.userId = ? AND t.skillPointsEarned = 0 AND g.equipped_to IS NOT NULL AND t.purchaseDate = ( SELECT MAX(t2.purchaseDate) FROM TransactionLog t2 WHERE t2.gearId = t.gearId)
        ORDER BY t.purchaseDate DESC`;
    pool.query(SQLSTATEMENT, [userId], callback);
};


module.exports.getPurchaseDetails = (userId, gearId, callback) => {
    const SQLSTATEMENT = `
        SELECT skillPointsSpent
        FROM TransactionLog
        WHERE userId = ? AND gearId = ? LIMIT 1`;
    pool.query(SQLSTATEMENT, [userId, gearId], callback);
};

module.exports.refundSkillPoints = (userId, amount, callback) => {
    const SQLSTATEMENT = `UPDATE User SET skillpoints = skillpoints + ? WHERE user_id = ?`;
    pool.query(SQLSTATEMENT, [amount, userId], callback);
};

module.exports.releaseGear = (gearId, callback) => {
    const SQLSTATEMENT = `UPDATE Gear SET equipped_to = NULL WHERE gear_id = ?`;
    pool.query(SQLSTATEMENT, [gearId], callback);
};
module.exports.logSellTransaction = (userId, gearId, refundAmount, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO TransactionLog (userId, gearId, skillPointsSpent, skillPointsEarned, purchaseDate)
        VALUES (?, ?, 0, ?, NOW())`;
    pool.query(SQLSTATEMENT, [userId, gearId, refundAmount], callback);
};

module.exports.getPetById = (petId, callback) => {
    const SQLSTATEMENT = `SELECT pet_id, level, experience FROM Pets WHERE pet_id = ?`;
    pool.query(SQLSTATEMENT, [petId], (error, results) => {
        if (error) {
            console.error("SQL Error in getPetById:", error);
        } else {
            console.log("Query Results for getPetById:", results);
        }
        callback(error, results[0]);
    });
};

module.exports.getPetsByIds = (petIds, callback) => {
    const SQLSTATEMENT = `SELECT pet_id, level, experience FROM Pets WHERE pet_id IN (?)`;
    pool.query(SQLSTATEMENT, [petIds], callback);
};

module.exports.levelUpPet = (petId, callback) => {
    const SQLSTATEMENT = `UPDATE Pets SET level = level + 1, experience = 0 WHERE pet_id = ?`;
    pool.query(SQLSTATEMENT, [petId], callback);
};

module.exports.logBattle = (pet1Id, pet2Id, winnerId, callback) => {
    const SQLSTATEMENT = `INSERT INTO Battle (pet1_id, pet2_id, winner_id) VALUES (?, ?, ?)`;
    pool.query(SQLSTATEMENT, [pet1Id, pet2Id, winnerId], callback);
};

module.exports.addPetXP = (petId, xp, callback) => {
    const SQLSTATEMENT = `UPDATE Pets SET experience = experience + ? WHERE pet_id = ?`;
    pool.query(SQLSTATEMENT, [xp, petId], callback);
};
