const pool = require('../services/db');

module.exports.insertCompletion = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO UserCompletion (challenge_id, user_id, completed, creation_date, notes)
        VALUES (?, ?, ?, ?, ?)
    `;
    const VALUES = [data.challenge_id, data.user_id, data.completed, data.creation_date, data.notes];
    pool.query(SQLSTATEMENT, VALUES, callback);
};

module.exports.selectById = (user_id, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User WHERE user_id = ?
    `;
    pool.query(SQLSTATEMENT, user_id, callback);
};

module.exports.selectChallengeById = (challenge_id, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM FitnessChallenge WHERE challenge_id = ?
    `;
    pool.query(SQLSTATEMENT, challenge_id, callback);
};

module.exports.updateUserSkillpoints = (user_id, skillpointsAwarded, callback) => {
    const SQLSTATEMENT = `
        UPDATE User
        SET skillpoints = skillpoints + ?
        WHERE user_id = ?
    `;
    const VALUES = [skillpointsAwarded, user_id];
    pool.query(SQLSTATEMENT, VALUES, callback);
};

module.exports.getParticipants = (challenge_id, callback) => {
    const SQLSTATEMENT = `
        SELECT user_id, completed, creation_date, notes
        FROM UserCompletion
        WHERE challenge_id = ?
    `;
    pool.query(SQLSTATEMENT, challenge_id, callback);
};
