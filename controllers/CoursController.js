const express = require('express');
const mongoose = require('mongoose');
const Cours = require('../models/Cours');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Instructeur = require('../models/Instructeur');


//create course 
exports.createCourse = async (req, res) => {
    try {
        console.log("Body:", req.body);
        const course = new Cours (req.body);
        console.log("cours avant l'enregistrement", course);
        await course.save();
        return res.status(201).json({message: "Course created successfuly"});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({message: "Server error"});
    }
};

//get all course 
//la methode populate nous permet de recupperer les information de l'instructeur à partir de son id
exports.getAllCourses = async (req, res) => {
    const courses = await Cours.find().populate("instructionId", "name lastname email");
    res.status(200).json(courses);
}

//get courses by id
exports.getAllCourseById = async (req, res) => {
    const course = await Cours.findById(req.params.id).populate("instructionId", "name lastname email");
    if(!course) 
    return res.status(404).json({message: "Course not found"});
    res.status(200).json(course);
}

//get course by instructor
exports.getAllCoursesByInstructor = async (req, res) => {
    try {
        const instructorId = new mongoose.Types.ObjectId(req.params.id);
        const course = await Cours.find({instructionId: instructorId});
        res.json(course);
    }
    catch(error) {
        res.status(500).json({message: "Server error"});
    }
}


//update course
exports.updateCourse = async (req, res) => {
    try {
        const course = await Cours.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!course)
        return res.status(404).json({message: "Course not found"});
        res.status(200).json({message: "Course updated succefully", course});
    }
    catch(error) {
        res.status(500).json({message: "Server error"});
    }
}

//delete course
exports.deleteCourse = async (req, res) => {
    await Cours.findByIdAndDelete(req.params.id);
    res.status(200).json({message: "Course deleted succefully"});
}






