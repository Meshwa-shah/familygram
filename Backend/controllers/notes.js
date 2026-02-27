import { notemodel, notereactionmodel } from "../models/model.js";

export const addnote = async (req, res) => {
    try {
        const { name, image, post } = req.body;
        const addnote = new notemodel({
            name: name,
            image: image,
            post: post
        })
        await addnote.save();
        if (addnote) {
            const fetchnotes = await notemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "note added", data: fetchnotes });
        }
        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const addreaction = async (req, res) => {
    try {
        const { id, name, type, image } = req.body;
        const addnotereact = new notereactionmodel({
            type: type,
            name: name,
            id: id,
            image: image
        })
        await addnotereact.save();
        if (addnotereact) {
            const [inc, add] = await Promise.all([
                await notemodel.findByIdAndUpdate(
                    { _id: id },
                    { $inc: { [type]: 1 } },
                    { new: true }
                ),
                await notemodel.findByIdAndUpdate(
                    { _id: id },
                    { $push: { "reactions": addnotereact._id } },
                    { new: true }
                )
            ])
            const fetchnotes = await notemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "reaction added", data: fetchnotes });
        }
        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const removereaction = async (req, res) => {
    try {
        const { id, pid, type } = req.body;
        const [dec, remove] = await Promise.all([
            await notemodel.findByIdAndUpdate(
                { _id: pid },
                { $inc: { [type]: -1 } },
                { new: true }
            ),
            await notemodel.findByIdAndUpdate(
                { _id: pid },
                { $pull: { "reactions": id } },
                { new: true }
            )
        ]);
        if (dec && remove) {
            const del = await notereactionmodel.findByIdAndDelete(id, { new: true });
            const fetchnotes = await notemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "reaction removed", data: fetchnotes });
        }

        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const deletenote = async (req, res) => {
    try {
        const { id } = req.body;
        const delnote = await notemodel.findByIdAndDelete(id, { new: true });
        if (delnote) {
            const findnote = await notemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, message: "note deleted", data: findnote });
        }
        else {
            res.status(201).json({ success: false, message: "something went wrong" });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const changeseen = async (req, res) => {
    try {
        const { name, id } = req.body;
        const addseen = await notemodel.findByIdAndUpdate(
            { _id: id },
            { $push: { "seen": name } },
            { new: true }
        )
        if (addseen) {
            const fetchnote = await notemodel.find({}).populate('reactions');
            res.status(201).json({ success: true, data: fetchnote })
        }
        else {
            res.status(201).json({ success: false });
        }
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const fetchnotes = async (req, res) => {
    try {
        const fetch = await notemodel.find({}).populate('reactions')
        res.status(201).json({
            success: true,
            data: fetch
        })
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const fetchname = async (req, res) => {
    try {
        const name = req.body.name;
        const fetch = await notemodel.find({ name:name }).populate('reactions')
        res.status(201).json({
            success: true,
            data: fetch
        })
    }

    catch (err) {
        res.status(500).json({ message: err.message });
    }
}