require('dotenv').config();
const express = require('express');
const connectDB= require('./app/config/db');

connectDB();
const app= express();


//Middleware
app.use(express.json());


//Routes
const studentRoutes = require('./app/routes/studentRoutes');
app.use('/student', studentRoutes);


//Server
const PORT = process.env.PORT;
app.listen(PORT, (error)=>{
    if(error){
        console.log(error);
    }
    else{
        console.log('Server is running on', `http://localhost:${PORT}`)
    }
})