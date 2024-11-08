const pool = require('../services/db')

module.exports.selectAll = (callback) => {
    const SQLSTATEMENT =`
        SELECT * FROM User
    `
    pool.query(SQLSTATEMENT,callback)
}

module.exports.validate = (data,callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User WHERE username = ?
    `
    const VALUES = [data]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

module.exports.insertSingle = (data,callback) =>{
    const SQLSTATEMENT = `
        INSERT INTO User (username,skillpoints)
        VALUES (?,?)
    `
    const VALUES = [data.username,data.skillpoints]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

module.exports.selectById = (data,callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User WHERE user_id = ?
    `;
    const VALUES = [data]
    pool.query(SQLSTATEMENT,VALUES,callback)
}

module.exports.updateById = (data,callback) =>{
    const SQLSTATEMENT = `
        UPDATE User
        SET username = ?, skillpoints = ?
        WHERE user_id = ?
    `
    const VALUES = [data.username,data.skillpoints,data.id]
    pool.query(SQLSTATEMENT,VALUES,callback)
}