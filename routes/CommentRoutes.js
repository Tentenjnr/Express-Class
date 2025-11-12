import e from "express";
import { ForComment, forOneComment,  } from "../Controllers/CommentController.js";
import authorize from "../middlewares/authorize.js";
const router = e.Router(); 

router.post('/:postId',authorize(["admin",'user']),ForComment) 

router.get('/:id',forOneComment)

export default router;