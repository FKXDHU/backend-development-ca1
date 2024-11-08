const model = require('../models/challengeModel')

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