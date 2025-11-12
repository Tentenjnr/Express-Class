import Comment from "../Models/comment.js"
import Post from "../Models/Post.js"

let ForComment = async (req,res)=>{
    try {
        let { content } = req.body;
        let { postId } = req.params;

        let onePost = await Post.findById(postId);

        if(!onePost){
            return res.status(404).json({message:"Post not found"})
        }
        
        if ( !content) {
            return res.status(400).json({message:"All fields are required"});
        }

        let NewComment = await Comment.create({
            content,
            author:req.user.id,
            postId
        })

        let updatePost = await Post.findByIdAndUpdate(postId, { $push: { Comments: NewComment._id } }, { new: true });

        res.status(201).json({message:"comment created successfully" ,NewComment});
        
    }catch (error) {
        console.log(error)
    }

}

let forOneComment = async (req,res)=>{
    try {
        let {id} = req.params;
        let ForComment = await Comment.findById(id).populate('author','Content role -_id') 

        if(!ForComment){
            return res.status(404).json({message:"comment not found"})
        }

        res.status(200).json({message:"comment found", Comment})

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server Error"})
    }

};

    let allComment = async(req,res)=>{
    try {
        let Comment = await User.find();
        
        if(Comment.length === 0){
            return res.status(404).json({message:"No Comment found"});
        }

        res.status(200).json({Comment});

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
}


export {
    ForComment,
    allComment,
    forOneComment

  
}