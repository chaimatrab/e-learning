const express = require('express');
const router = express.Router();
const InstructeurController = require("../controllers/InstructeurController");


router.post("/register", InstructeurController.register);
router.post("/login", InstructeurController.login);
router.get("/all", InstructeurController.getAllInstructors);
router.get("/:id", InstructeurController.getAllInstructorsById);
router.delete("/:id", InstructeurController.deleteInstructor);

module.exports = router;

