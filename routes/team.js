const express = require("express");
const router = express.Router();

//import model
const { Team } = require("../models");

//routes
//add new team
router.post("/new", async (req, res)=>{
    try{
        //add new team
        const team = req.body;
        await Team.create(team);
        res.status(200).send({
            message: "successfully created",
        });

    }catch (error){
        res.status(500).send({
            message: "an error accured during adding new team",
            error,
        });
    }
});
//get all team
router.get("/", async (req, res)=>{
    try{
        const listOfTeam = await Team.findAll();
        res.status(200).json(listOfTeam);
    }catch (error){
        res.status(500).send({
            message: "an error accured while retrieving team data",
            error,
        });
    }
});
//update a team
router.put("/:id", async (req, res)=>{
    try{
        //get the id
        const id = req.params.id;
        const{name,position} = req.body;
        const updatedTeam = await Team.update({
            name:name,
            position:position,
        },
        {where: {id:id}}
    );
    res.status(200).send({
            message: "successfully updated",
            data: updatedTeam,
        });
        }catch (error){
        res.status(500).send({
            message: "an error accured when updating team record",
            error,
        });
    }
});