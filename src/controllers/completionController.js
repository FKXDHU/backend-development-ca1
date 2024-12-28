const model = require('../models/completionModel')

module.exports.getSkillpoints = (req,res,next) => {
    const data = {
        challenge_id : req.params.id,
        user_id : req.body.user_id,
        completed : req.body.completed,
        creation_date : req.body.creation_date,
        notes : req.body.notes
    }
    if(!creation_date){
        res.status(400).json({message:"Error creation_date is undefined"})
    }

    const callback = (error,results) => {
        if(error){
            console.error("Error getSkillpoints:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message: "Challenge not found"})
            }else{
                const skillpoints = completed ? results[0].skillpoints : 5
                req.completionData = data
                next()
            }
        }
    }

    model.getSkillpoints(data,callback)
}

module.exports.createCompletion = (req,res,next) =>{
    const data = req.completionData
    
    const callback = (error,results) => {
        if(error){
            console.error("Error createCompletion:",error)
            res.status(500).json(error)
        }else{
            req.completionId = results.insertId
            next()
        }
    }

    model.createCompletion(data,callback)
}

module.exports.readCompletionById = (req,res) => {
    const id = req.completionId
    
    const callback = (error,results) => {
        if(error){
            console.error("Error readCompletionById:",error)
            res.status(500).json(error)
        }else{
            if(results.length == 0){
                res.status(404).json({message:"Completion record not found"})
            }else res.status(201).json(results[0])
        }
    }

    model.selectById(id,callback)
}