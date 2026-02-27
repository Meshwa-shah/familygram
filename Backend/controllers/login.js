import { usermodel } from "../models/model.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cloudinary from "../cloudinary/cloudinary.js";
import fs from 'fs';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(201).json({ success: false, message: "write all the credentials" });
        }
        const user = await usermodel.findOne({ email: email });
        if (!user) {
            return res.status(201).json({ success: false, message: "wrong email" })
        }
        const ismatch = bcrypt.compareSync(password, user.password);
        if (!ismatch) {
            return res.status(201).json({ success: false, message: "wrong password" });
        }
        const refreshtoken = jwt.sign({ email }, process.env.JWT_USER_KEY, { expiresIn: '7d' });
        res.cookie('token', refreshtoken, { httpOnly: true, sameSite: 'lax', secure: false });
        return res.status(201).json({ success: true, message: `welcome ${user.name}`, data:user })
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password || !req.file) {
            return res.status(201).json({ success: false, message: "Please fill the whole form" })
        }
        const findmail = await usermodel.findOne({ email: email });
        if (findmail) {
            return res.status(201).json({ success: false, message: "email already exists " });
        }
        const upload = await cloudinary.uploader.upload(req.file.path, {
            folder: "uploads/"
        })
        const hashed = await bcrypt.hash(password, 10);
        const adduser = new usermodel({
            name: name,
            email: email,
            password: hashed,
            image: {
                url: upload.url,
                public_id: upload.public_id,
                secure_url: upload.secure_url
            }
        })
        await adduser.save();
        if (adduser) {
            fs.unlinkSync(req.file.path);
            const refreshtoken = jwt.sign({ email }, process.env.JWT_USER_KEY, { expiresIn: '7d' });
            res.cookie('token', refreshtoken, { httpOnly: true, sameSite: 'lax', secure: false });
            return res.status(201).json({ success: true, message: "You are signed in", user: adduser })
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}