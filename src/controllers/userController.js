const model = require('../models/userModel')

module.exports.readAllUser = (req,res) =>{
    const callback = (error,results) =>{
        if(error){
            console.error("Error readAllUser:", error)
            res.status(500).json(error)
        }else res.status(200).json(results)
    }
    model.selectAll(callback)
}

module.exports.validate = (req,res,next) =>{
    if(!req.body.username){
        res.status(400).json({message:"Error username is undefined"})
    }
    const callback = (error,results) =>{
        if(error){
            console.error("Error createNewUser:",error)
            res.status(500).json(error)
        }else{
            if(results.length > 0){
                res.status(409).json({message: "Username already exists"})
            }
            else{
                next()
            }
        }
    }
    model.validate(req.body.username,callback)
}

module.exports.createNewUser = (req,res,next) =>{
    const data = {
        username: req.body.username,
        skillpoints : 0
    }
    const callback = (error,results) =>{
        if(error){
            console.error("Error createNewUser:", error)
            res.status(500).json(error)
        }else{
            req.userId = results.insertId;
            next();
        }
    }
    model.insertSingle(data,callback)
}

module.exports.readUserById = (req,res) => {``
    let userId = req.userId
    if(!userId){
        userId = req.params.id
    }
    const callback = (error,results) => {
        if(error){
            console.error("Error readUserById:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message:"User not found"})
            }else res.status(200).json(results[0])
        }
    }
    model.selectById(userId,callback)
}

module.exports.updateUserById = (req,res,next) => {
    if(!req.body.username || !req.body.skillpoints){
        res.status(400).json({message:"Error username or skillpoints is undefined"})
    }

    const data = {
        id : req.params.id,
        username : req.body.username,
        skillpoints : req.body.skillpoints
    }

    const callback = (error,results) => {
        if(error){
            console.error("Error updateUserById:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message:"User not found"})
            }else{
                req.userId = results.insertId
                next()
            }
        }
    }
    model.updateById(data,callback)
}