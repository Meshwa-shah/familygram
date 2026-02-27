import express from 'express';
import { login, signup } from "../controllers/login.js";
import upload from '../multer/multer.js'

const loginrouter = express.Router();

loginrouter.post('/login', login);
loginrouter.post('/signup', upload.single('image'), signup)

export default loginrouter
