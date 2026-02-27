import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(cors({
    origin: process.env.FRONT_PORT,
    credentials: true
}));
app.use(cookieParser());


import loginrouter from './routes/loginroutes.js'
import notesrouter from './routes/noteroutes.js';
import photorouter from './routes/photoroutes.js';
import letterrouter from './routes/letterroutes.js';

const port = process.env.PORT || 8080;
const url = process.env.MONGO_URL;

mongoose.connect(url)
.then(() => console.log(`mongodb connected`))
.catch((err) => console.log(`err: ${err}`));

app.use('/user', loginrouter);
app.use('/notes', notesrouter);
app.use('/photos', photorouter);
app.use('/letter', letterrouter);

app.listen(port, () => {
    console.log(`server running on ${port}`)
});

