const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
    },

    studentId: {
        type: String,
        required: true,
        unique: true,
    },

    standard: {
        type: String,
        required: true,
    },

    medium: {
        type: String,
        required: true,
    },

    blood: {
        type: String,
        required: true,
    },

    phone: {
        type: String,
        required: true,
    },

    address: {
        type: String,
        required: true,
    }

});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;