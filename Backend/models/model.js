import mongoose from "mongoose";

export const userschema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    image: {
        url: String,
        public_id: String,
        secure_url: String
    }
}, { timestamps: true });

export const notereactionschema = new mongoose.Schema({
    type: String,
    name: String,
    id: String,
    seen: [String],
    image: String
}, { timestamps: true });

export const noteschema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    image: {
        type: String,
        require: true
    },
    post: {
        type: String,
        require: true
    },
    love: {
        type: Number,
        default: 0
    },
    reactions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "notereaction"
    }],
    seen: [String]
}, { timestamps: true });

export const imagereactionschema = new mongoose.Schema({
    type: String,
    name: String,
    id: String,
    seen: [String],
    image: String
}, { timestamps: true });

export const imagecomment = new mongoose.Schema({
    name: String,
    image: String,
    comment: String,
    seen: [String]
}, { timestamps: true });

export const imageschema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    image: {
        url: String,
        public_id: String,
        secure_url: String
    },
    profile: String,
    caption: {
        type: String,
        require: true
    },
    love: {
        type: Number,
        default: 0
    },
    reactions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "imagereaction"
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "imagecomment"
    }],
    seen: [String]
}, {timestamps: true});

export const letterlikeschema = new mongoose.Schema({
    id: String,
    image: String,
    name: String,
    seen: [String]
}, {timestamps: true});

export const letterschema = new mongoose.Schema({
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    islocked: {
        type: Boolean,
        required: true,
        default: false
    },
    content: {
        type: String,
        required: true
    },
    openat: {
        type: String
    },
    likes: {
        type: Number,
        default: 0
    },
    likedby: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'letterlikes'
    }]
}, { timestamps: true });

export const usermodel = mongoose.model("user", userschema);
export const notereactionmodel = mongoose.model("notereaction", notereactionschema);
export const notemodel = mongoose.model("notes", noteschema);
export const imagereactionmodel = mongoose.model("imagereaction", imagereactionschema);
export const imagecommentmodel = mongoose.model("imagecomment", imagecomment);
export const imagemodel = mongoose.model('image', imageschema);
export const letterlikemodel = mongoose.model('letterlikes', letterlikeschema);
export const lettermodel = mongoose.model("letter", letterschema);
