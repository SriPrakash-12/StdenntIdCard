const express = require('express');
const router = express.Router();

const Student = require("../Module/studentModule");


// ADD STUDENT
router.post("/add", async (req, res) => {

    try {

        const student = await Student.create(req.body);

        res.status(200).json({
            success: true,
            message: "Student added successfully",
            student,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
});


// GET ALL STUDENTS
router.get("/", async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json({
            success: true,
            students,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
});


// UPDATE STUDENT
router.put("/update/:id", async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            student,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
});


// DELETE STUDENT
router.delete("/delete/:id", async (req, res) => {

    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully',
            student,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});

module.exports = router;