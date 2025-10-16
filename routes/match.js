const express = require("express");
const router = express.Router();

//import model
const { Match } = require("../models");

//routes
//add new match
router.post("/new", async (req, res)=>{
    try{
        //add new player
        const match = req.body;
        await Match.create(match);
        res.status(200).send({
            message: "successfully created",
        });

    }catch (error){
        res.status(500).send({
            message: "an error accured during adding new match",
            error,
        });
    }
});
//get all match
router.get("/", async(req, res)=>{
    try{
        const listOfMatch = await Match.findAll();
        res.status(200).json(listOfMatch);
    }catch (error){
        res.status(500).send({
            message: "an error accured while retrieving match data",
            error,
        });
    }
});
//update a match
router.put("/:id", async (req, res)=>{
    try{
        //get the id
        const id = req.params.id;
        const{name,position} = req.body;
        const updatedMatch = await Match.update({
            name:name,
            position:position,
        },
        {where: {id:id}}
    );
    res.status(200).send({
            message: "successfully updated",
            data: updatedMatch,
        });
        }catch (error){
        res.status(500).send({
            message: "an error accured when updating match record",
            error,
        });
    }
});
//delete match
router.delete("/:id", async (req, res)=>{
    try{
        //get the id
        const id = req.params.id;
        const delMatch = await Match.destroy({
            
        where: {id:id},
    });
    res.status(200).send({
            message: " deleted successfully ",
            player: delMatch,
        });
        }catch (error){
        res.status(500).send({
            message: "an error accured while deleting match data",
            error,
        });
    }
});
module.exports = router;