const model = require('../models/challengeModel')

module.exports.readAllChallenge = (req,res) => {
    const callback = (error, results) => {
        if(error){
            console.error("Error readAllChallenge:",error)
            res.status(500).json(error)
        }else res.status(200).json(results)
    }
    model.selectAll(callback)
}

module.exports.validate = (req,res,next) => {
    const data = {
        challenge_id : req.params.id,
        user_id : req.body.user_id,
    }
    const callback = (error,results) => {
        if(error){
            console.error("Error validate:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(403).json({message:" Forbidden due to not correct creator."})
            }else next()
        }
    }
    model.validate(data,callback)
}

module.exports.updateChallengeById = (req,res,next) =>{
    if(!req.body.user_id || ! req.body.challenge || ! req.body.skillpoints){
        res.status(400).json({message:"Error user_id or challenge or skillpoints is undefined"})
    }
    const data = {
        challenge_id : req.params.id,
        user_id : req.body.user_id,
        challenge : req.body.challenge,
        skillpoints : req.body.skillpoints
    }

    const callback = (error,results) =>{
        if(error){
            console.error("Error updateChallengeById:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message:"Challenge not found"})
            }else{
                req.challengeId = results.insertId
                next()
            }
        }
    }
    model.updateById(data,callback)
}

module.exports.createNewChallenge = (req,res,next) =>{
    if(!req.body.challenge || !req.body.user_id || !req.body.skillpoints){
        res.status(400).json({message:"Error challenge or user_id or skillpoints is undefiend"})
    }
    const data = {
        challenge : req.body.challenge,
        user_id : req.body.user_id,
        skillpoints: req.body.skillpoints
    }
    console.log(data)
    const callback = (error,results) => {
        if(error){
            console.error("Error createNewChallenge:",error)
            res.status(500).json(error)
        }else{
            req.challengeId = results.insertId
            console.log(req.challengeId)
            next()
        }
    }

    model.insertSingle(data,callback)
}

module.exports.readChallengeById = (req,res) =>{ 
    let challengeId = req.challengeId
    if(!challengeId){
        challengeId = req.params.id
    }
    const callback = (error,results) => {
        if(error){
            console.error("Error readChallengeById:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message: "Challenge not found"})
            }else res.status(200).json(results[0])
        }
    }
    model.selectById(challengeId,callback)
}

module.exports.deleteChallengeById = (req,res) =>{
    const callback = (error,results) => {
        if(error){
            console.error("Error deleteChallengeById:", error)
            res.status(500).json(error)
        }else{
            if(results.affectedRows == 0){
                res.status(404).json({message:"Challenge not found"})
            }else res.status(204).send()
        }
    }

    model.deleteById(req.params.id,callback)
}