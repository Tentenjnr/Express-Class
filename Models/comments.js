import mongoose from "mongoose";

const commentSchema =  mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true 
    }
},{timestamps:true});

const User = mongoose.model('comment', commentSchema);

export default User;