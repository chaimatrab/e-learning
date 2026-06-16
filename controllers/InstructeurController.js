const express = require('express');
const mongoose = require('mongoose');
const Instructeur = require('../models/Instructeur');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

//inscription
exports.register = async (req, res) => {
    try {
        console.log("body reçu:", req.body);
        const {name, lastname, email, password, bio} = req.body;
        console.log("email chercher:", email);
        const existing = await Instructeur.findOne({email});
        if(existing) {
            return res.status(400).json({message: "Instructeur already exist"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const instructor = new Instructeur({
            name,
            lastname,
            email,
            password:hashedPassword,
            bio,
        });
        await instructor.save();
        res.status(201).json({message: "Instructeur registred successfully"});
    }
    catch(error) {
        res.status(500).json({message: "Server error"});
    }
};


//login
exports.login = async (req, res) => {
    try {
        const {
            email, password
        } = req.body;
        const instructor = await Instructeur.findOne({email});
        if(!instructor)
            return res.status(404).json({message: "Instructeur not found"});
            const isMatch = await bcrypt.compare(password, instructor.password);
            //si if contient un seul  instructeur on peut enlever les accolades
            if(!isMatch) 
                return res.status(400).json({message: "Mot de passe incorrect"});
            const token = jwt.sign({id: instructor._id},
                process.env.JWT_SECRET, {expiresIn: "1h"});
                res.status(200).json({token});
        } 
    catch(error) {
        res.status(500).json({message: "Server error"});
    }
    };

//difference entre le travail avec try catch et sans try et catch
//avec try et catch: on peut attraper les erreur et les gérer de manière appro
//tandis que sans try et catch : si une erreur se produit, elle faire planter l'app

//get all formateur
exports.getAllInstructors = async (req, res) => {
    const instructors = await Instructeur.find();
    res.status(200).json(instructors);
}

//exports.getAllInstructors = async (req, res) => {
    //try {
        //console.log("route pour tout les formateur");
        //const instructors = await Instructeur.find();
        //console.log("nombre des formateur:", instructors.length);
        //console.log("liste de formateur:", instructors);
        //res.status(200).json(instructors);
    //}
    //catch(error) {
       // consolr.error("error", error);
       // res.status(500).json({message: "error server"});
   // }
//}


//get formateur by id
exports.getAllInstructorsById = async (req, res) => {
    const id = req.params.id;
    const instructor = await Instructeur.findById(id);
    if(!instructor) 
    return res.status(404).json({message: "Instructeur not found"});
    res.status(200).json(instructor);
}

//exports.getAllInstructorsById = async (req, res) => {
    //try {
      //  console.log("id resu:", req.params.id);
       // const instructor = await Instructeur.findById(req.params.id);
       // console.log("resulatat mongodb:", instructor);
       // if(!instructor) 
      //  return res.status(404).json({message: "Instructeur not found"});
      //  res.status(200).json(instructor);
    //}
    //catch(error) {
       // consolr.error("error", error);
       // res.status(500).json({message: "error server"});
   // }
//}



//delete formateur
exports.deleteInstructor = async (req, res) => {
    await Instructeur.findByIdAndDelete(req.params.id);
    return res.status(200).json({message: "Instructeur deleted successfuly"});
}

