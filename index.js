const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

dotenv.config();

const app = express();


// Middleware

app.use(express.json());
app.use(cors());


// Routes

const userRoutes = require('./Routes/userRoutes');
const studentRoutes = require('./Routes/studentRoutes');

app.use('/api/users', userRoutes);
app.use('/api/students', studentRoutes);


// Default Route

app.get("/", (req, res) => {
    res.send('Backend Server is Running...');
});


// MongoDB Connection

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB is connected');
})
.catch((err) => {
    console.log('Error connecting to MongoDB', err);
});


// Server

app.listen(process.env.PORT, () => {
    console.log(`Server is running on ${process.env.PORT}`);
});