const pool = require('../services/db')

module.exports.selectAll = (callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM FitnessChallenge 
    `
    pool.query(SQLSTATEMENT,callback)
}

module.exports.validate = (data,callback) => {
    const SQLSTATEMENT = `
        SELECT u.user_id, fc.creator_id
        FROM User u
        JOIN FitnessChallenge fc ON u.user_id = fc.creator_id
        WHERE fc.challenge_id = ? AND u.user_id = ?
    `
    const VALUES = [data.challenge_id,data.user_id]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

module.exports.updateById = (data,callback) => {
    const SQLSTATEMENT = `
        UPDATE FitnessChallenge
        SET creator_id = ?, challenge = ?, skillpoints = ?
        WHERE challenge_id = ?
    `
    const VALUES = [data.user_id,data.challenge,data.skillpoints,data.challenge_id]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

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

module.exports.deleteById = (data,callback) => {
    const SQLSTATEMENT = `
        DELETE FROM FitnessChallenge where challenge_id = ?
    `
    pool.query(SQLSTATEMENT,data,callback)
}