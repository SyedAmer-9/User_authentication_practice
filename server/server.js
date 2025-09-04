import express from 'express'
import mongoose  from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'

import authRoutes from './routes/auth.js';

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5002

app.use(cors());
app.use(express.json());

app.use('/api/auth',authRoutes)

app.get('/',(req,res)=>{
    res.send('Auth Server is running !');
});

mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to MongoDB");
        app.listen(PORT,()=> console.log(`Server is Running on Port ${PORT}`));
    })
    .catch(err=> console.error('Database Connection error',err));
    