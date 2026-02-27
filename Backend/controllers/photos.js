import { imagemodel, imagereactionmodel, imagecommentmodel  } from "../models/model.js";
import cloudinary from "../cloudinary/cloudinary.js";
import fs from 'fs';

export const addphoto = async (req, res) => {
    try {
        const { name, profile, caption } = req.body;
        const file = req.file;
        const upload = await cloudinary.uploader.upload(req.file.path, {
            folder: "uploads/"
        });
        const addimage = new imagemodel({
            name: name,
            profile: profile,
            caption: caption,
            image: {
                url: upload.url,
                public_id: upload.public_id,
                secure_url: upload.secure_url,
            }
        });
        await addimage.save();
        if(addimage){
            fs.unlinkSync(req.file.path);
            const fetch = await imagemodel.find({}).populate('reactions');
            res.status(201).json({ success:true, message:"Image uploaded", data:fetch });
        }
        else{
            res.status(201).json({ success:false, message:"something went wrong" });
        }    
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const addimagereaction = async (req, res) => {
    try {
        const { id, name, type, image } = req.body;
        const addimagereact = new imagereactionmodel({
            type: type,
            name: name,
            id: id,
            image: image
        })
        await addimagereact.save();
        if (addimagereact) {
            const [inc, add] = await Promise.all([
                await imagemodel.findByIdAndUpdate(
                    { _id: id },
                    { $inc: { [type]: 1 } },
                    { new: true }
                ),
                await imagemodel.findByIdAndUpdate(
                    { _id: id },
                    { $push: { "reactions": addimagereact._id } },
                    { new: true }
                )
            ])
            const fetchimage = await imagemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "reaction added", data: fetchimage});
        }
        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const removeimagereaction = async (req, res) => {
    try {
        const { id, pid, type } = req.body;
        const [dec, remove] = await Promise.all([
            await imagemodel.findByIdAndUpdate(
                { _id: pid },
                { $inc: { [type]: -1 } },
                { new: true }
            ),
            await imagemodel.findByIdAndUpdate(
                { _id: pid },
                { $pull: { "reactions": id } },
                { new: true }
            )
        ]);
        if (dec && remove) {
            const del = await imagereactionmodel.findByIdAndDelete(id, { new: true });
            const fetchimg = await imagemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "reaction removed", data: fetchimg });
        }

        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}


export const deletephoto = async (req, res) => {
    try {
        const { id } = req.body;
        const delphoto = await imagemodel.findByIdAndDelete(id, { new: true });
        if (delphoto) {
            const findphoto = await imagemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "photo deleted", data: findphoto });
        }
        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const fetchimage = async (req, res) => {
    try {
        const fetch = await imagemodel.find({}).populate('reactions')
        res.status(201).json({
            success: true,
            data: fetch
        })
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const changeimgseen = async (req, res) => {
    try {
        const { name, id } = req.body;
        const addseen = await imagemodel.findByIdAndUpdate(
            { _id: id },
            { $push: { "seen": name } },
            { new: true }
        )
        if (addseen) {
            const fetchimg = await imagemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, data: fetchimg })
        }
        else {
            res.status(201).json({ success: false });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const addcomment = async (req, res) => {
    try{
        const {name, image, comment, id} = req.body;
        const add = new imagecommentmodel({
            name: name,
            image: image,
            comment: comment
        });
        await add.save();
        if(add){
            const addmain = await imagemodel.findByIdAndUpdate(
                {_id: id},
                { $push: { "comments": add._id}},
                {new: true}
            );
            const fetch = await imagemodel.findById(id)
            .populate('comments')
            .populate('reactions');

            res.status(201).json({ success:true, message:"comment added", data:fetch})
        }
        else{
            res.status(201).json({ success:false, message: "something went wrong"});
        }
    }

    catch(err){
         res.status(500).json({ message: err.message });
    }
}

export const fetchcomment = async (req, res) => {
    try{
        const { id } = req.body;
        const fetch = await imagemodel.findOne({ _id:id }).populate('comments');
        res.status(201).json({ success: true, data:fetch });
    }

    catch(err){
        res.status(500).json({ message: err.message });
    }
}
