import { lettermodel, letterlikemodel } from "../models/model.js";

export const addletter = async (req, res) => {
    try {
        const { from, to, title, content, openat } = req.body;
        if (!from || !to || !title || !content) {
            return res.status(201).json({
                success: false,
                message: "All required fields must be provided",
            });
        }
        const islocked = !!openat;
        const letter = new lettermodel({
            from,
            to,
            title,
            content,
            openat,
            islocked,
        })
        await letter.save();
        if (letter) {
            const fetch = await lettermodel.find({}).populate('likedby');
            return res.status(201).json({
                success: true,
                message: "Letter created successfully",
                data: fetch,
            });
        }
        else{
            return res.status(201).json({
                success: false,
                message: "something went wrong"
            })
        }
    }

    catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

export const fetchletter = async (req, res) => {
    try{
         const fetch = await lettermodel.find({}).populate('likedby');
         res.status(201).json({
            success: true,
            data: fetch
         })
    }

    catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

export const deleteletter = async (req, res) => {
    try{
        const {id} = req.body;
        const del = await lettermodel.findByIdAndDelete(
            {_id: id},
            {new: true}           
        )
        if(del){
            const fetch = await lettermodel.find({}).populate('likedby');
            return res.status(201).json({
                success: true,
                message: "letter deleted",
                data: fetch
            })
        }
        else{
            return res.status(201).json({
                success: false,
                message:"something went wrong"
            })
        }
    }

    catch(err){
        return res.status(500).json({ message: err.message });
    }
}

export const addlikes = async (req, res) => {
    try{
        const {id, name, image} = req.body;
        const add = new letterlikemodel({
            id: id,
            name: name,
            image: image,
        });
        await add.save();
        if(add){
            const [inc, add] = await Promise.all([
                await lettermodel.findByIdAndUpdate(
                    {_id: id},
                    { $inc: { "likes": 1}},
                    {new: true}
                ),
                await lettermodel.findByIdAndUpdate(
                    {_id: id},
                    { $push: {"likedby": add._id}},
                    {new: true}
                )
            ])
            const fetchletter = await lettermodel.find({}).populate('likedby');
            res.status(201).json({ success: true, message: "letter liked", data:fetchletter });
        }
        else{
            res.status(201).json({ success:false, message:"something went wrong"}); 
        }
    }

    catch(err){
         return res.status(500).json({ message: err.message });
    }
}

export const removelikes = async (req, res) => {
    try{
        const {id, pid} = req.body;
        const [dec, rem] = await Promise.all([
            await lettermodel.findByIdAndUpdate(
                {_id: pid},
                {$inc: { "likes": -1}},
                {new: true}
            ),
            await lettermodel.findByIdAndUpdate(
                {_id: pid},
                {$pull: {"likedby": id}},
                {new: true}
            )
        ])
        if(dec && rem){
            const del = await letterlikemodel.findByIdAndDelete(id, { new: true });
            const fetchletter = await lettermodel.find({}).populate('likedby');
            res.status(201).json({ success: true, message: "letter disliked", data:fetchletter });
        }
        else{
            res.status(201).json({ success:false, message:"something went wrong"}); 
        }
    }

    catch(err){
         return res.status(500).json({ message: err.message });
    }
}

