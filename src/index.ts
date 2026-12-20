import express from "express";
import dotenv from "dotenv";
import connectDB from './config/db.js';
import authRoutes from './routes/users.js';
import usersRoutes from './routes/users.js';
import hotelsRoutes from './routes/users.js';
import roomsRoutes from './routes/users.js';


const app = express();
dotenv.config();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/hotels', hotelsRoutes);
app.use('/api/rooms', roomsRoutes);


async function server(){
    const PORT = process.env.PORT
    await connectDB(process.env.MONGO_URI!)

    app.listen(PORT, ()=> {
        console.log(`Server listening at port ${PORT}`)
    })
}

server()