const express = require("express");
const router = express.Router();

//import model
const { Player } = require("../models");

//routes
//add new player
router.post("/new", async (req, res)=>{
    try{
        //add new player
        const player = req.body;
        await Player.create(player);
        res.status(200).send({
            message: "successfully created",
        });

    }catch (error){
        res.status(500).send({
            message: "an error accured during adding new player",
            error,
        });
    }
});
//get all player
router.get("/", async(req, res)=>{
    try{
        const listOfPlayer = await Player.findAll();
        res.status(200).json(listOfPlayer);
    }catch (error){
        res.status(500).send({
            message: "an error accured while retrieving player data",
            error,
        });
    }
});
//update a player
router.put("/:id", async (req, res)=>{
    try{
        //get the id
        const id = req.params.id;
        const{name,position} = req.body;
        const updatedPlayer = await Player.update({
            name:name,
            position:position,
        },
        {where: {id:id}}
    );
    res.status(200).send({
            message: "successfully updated",
            data: updatedPlayer,
        });
        }catch (error){
        res.status(500).send({
            message: "an error accured when updating player record",
            error,
        });
    }
});
//delete player
router.delete("/:id", async (req, res)=>{
    try{
        //get the id
        const id = req.params.id;
        const delPlayer = await Player.destroy({
            
        where: {id:id},
    });
    res.status(200).send({
            message: " deleted successfully ",
            player: delPlayer,
        });
        }catch (error){
        res.status(500).send({
            message: "an error accured while deleting player data",
            error,
        });
    }
});
module.exports = router;