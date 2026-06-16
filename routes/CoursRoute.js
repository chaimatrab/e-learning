const express = require('express');
const router = express.Router();


const CoursController = require("../controllers/CoursController");


router.post("/add", CoursController.createCourse);
router.get("/all", CoursController.getAllCourses);
router.get("/:id", CoursController.getAllCourseById);
router.get("/instructor/:id", CoursController.getAllCoursesByInstructor);
router.put("/:id", CoursController.updateCourse);
router.delete("/:id", CoursController.deleteCourse);

module.exports = router;