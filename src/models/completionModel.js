const pool = require('../services/db')

module.exports.createCompletion = (data,callback) =>{
    const SQLSTATEMENT = `
        INSERT INTO UserCompletion (challenge_id, user_id, completed, creation_date, notes,)
        INSERT INTO User (skillpoints)
        VALUES (?, ?, ?, ?, ?,?)
    `
    const VALUES = [data.challenge_id, data.user_id, data.completed, data.creation_date, data.notes, data.completed ? data.challenge_skillpoints : 5];
    pool.query(SQLSTATEMENT, VALUES, callback)
} 

module.exports.getSkillpoints = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT skillpoints FROM FitnessChallenge WHERE challenge_id = ?;
    `;
    pool.query(SQLSTATEMENT, data.challenge_id, callback);
};

module.exports.selectById = (data,callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM CompletionRecord WHERE complete_id = ?;
    `
    pool.query(SQLSTATEMENT,data,callback)
}
