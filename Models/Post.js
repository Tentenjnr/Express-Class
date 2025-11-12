import mongoose from "mongoose";

const postSchema =  mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    snippet:{
        type:String,
        required:true,
        unique:true
    },
    content:{
        type:String,
        required:true
    },
    image:{
        type:String,
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    Comments:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:'comment',
    }],
},{timestamps:true});

const User = mongoose.model('post', postSchema);

export default User;