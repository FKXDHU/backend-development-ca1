const pool = require('../services/db')

module.exports.insertSingle = (data,callback) => {
    const SQLSTATEMENT = `
        INSERT INTO FitnessChallenge (challenge,creator_id,skillpoints)
        VALUES(?,?,?);
    `
    const VALUES = [data.challenge,data.user_id,data.skillpoints]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

module.exports.selectById = (data,callback) =>{
    const SQLSTATEMENT = `
        SELECT * FROM FitnessChallenge where challenge_id = ?
    `
    const VALUES = [data]
    pool.query(SQLSTATEMENT,VALUES,callback)
}