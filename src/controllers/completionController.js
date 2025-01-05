const model = require('../models/completionModel');

module.exports.createCompletion = (req, res, next) => {
    const creation_date = req.body.creation_date;
    const challenge_id = req.params.id;

    if (!creation_date) {
        return res.status(400).json({ message: "creation_date is required" });
    }

    const callback = (error, results) => {
        if (error) {
            console.error("Error fetching challenge:", error);
            res.status(500).json(error);
        } else {
            if (results.length === 0) {
                res.status(404).json({ message: "Challenge not found" });
            } else {
                req.challenge = results[0];
                next();
            }
        }
    };

    model.selectChallengeById(challenge_id, callback);
};

module.exports.validate = (req, res, next) => {
    const user_id = req.body.user_id;

    if (!user_id) {
        return res.status(400).json({ message: "user_id is required" });
    }

    const callback = (error, results) => {
        if (error) {
            console.error("Error validating user:", error);
            res.status(500).json(error);
        } else {
            if (results.length === 0) {
                res.status(404).json({ message: "User not found" });
            } else {
                req.user = results[0];
                next();
            }
        }
    };

    model.selectById(user_id, callback);
};

module.exports.insertCompletion = (req, res) => {
    const challenge_id = req.params.id;
    const challenge = req.challenge;

    const skillpointsAwarded = req.body.completed ? challenge.skillpoints : 5;
    const data = { 
        challenge_id, 
        user_id : req.body.user_id, 
        completed : req.body.completed, 
        creation_date : req.body.creation_date, 
        notes : req.body.notes 
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error inserting completion:", error);
            res.status(500).json(error);
        } else {
            const updateCallback = (err) => {
                if (err) {
                    console.error("Error updating skillpoints:", err);
                    res.status(500).json(err);
                } else {
                    res.status(201).json({
                        complete_id: results.insertId,
                        challenge_id,
                        user_id : data.user_id,
                        completed : data.completed,
                        creation_date : data.creation_date,
                        notes : data.notes,
                    });
                }
            };

            model.updateUserSkillpoints(data.user_id, skillpointsAwarded, updateCallback);
        }
    };

    model.insertCompletion(data, callback);
};

module.exports.getCompletionById = (req, res) => {
    const challengeId = req.params.id;

    const callback = (error, results) => {
        if (error) {
            console.error("Error fetching participants:", error);
            return res.status(500).json(error);
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "No participants found for this challenge" });
        }

        return res.status(200).json(results);
    };

    model.getParticipants(challengeId, callback);
};