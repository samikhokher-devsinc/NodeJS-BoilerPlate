const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.post("/", studentController.createStudent);
router.get("/", studentController.getStudents);
router.get("/recent-joins", studentController.getRecentJoinedStudents);
router.get("/:id", studentController.getStudentById);
router.delete("/:id", studentController.deleteStudent);

module.exports = router;