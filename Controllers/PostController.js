import post from "../Models/Post.js";

let forPost = async (req,res)=>{
    try {
        let { title, snippet, content } = req.body;

        if (!title || !snippet || !content) {
            return res.status(400).json({message:"All fields are required"});
        }

        let NewPost = await post.create({
            title,
            snippet,
            content,
            author:req.user.id
        })

       
         res.status(201).json({message:"post created successfully" ,NewPost});
        
    }catch (error) {
        console.log(error)
    }

}

let ForOnePost = async (req,res)=>{
    try {
        let {id} = req.params;
        let onePost = await post.findById(id)
            .populate({
                path: 'Comments',
                populate: { path: 'author', select: 'fullName role -_id' }
            }) 
            .populate('author','fullName role -_id')

        if(!onePost){
            return res.status(404).json({message:"Post not found"})
        }

        res.status(200).json({message:"Post found", onePost})

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server Error"})
    }
}

let updateOnePost = async (req,res)=>{
    try {
        let {postId} = req.params;
        let newData = req.body;

        let onePost = await post.findByIdAndUpdate(postId, newData,{new:true})

        if(!onePost){
            return res.status(404).json({message:"Post not found"})
        }

        res.status(200).json({message:"Post updated", onePost})

    } catch (error) {
        res.status(500).json({message:"Internal server error"})
        console.log(error)
    }
}

export {
    forPost,
    ForOnePost,
    updateOnePost
}