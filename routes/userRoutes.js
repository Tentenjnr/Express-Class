import e from "express";
import { allUser, deleteUser, forLogin, forSignup } from "../Controllers/userController.js";
import authorize from "../middlewares/authorize.js";
const router = e.Router(); 

router.post('/',forSignup) 

router.post('/login',forLogin) 

router.delete('/:id',authorize(['admin']) ,deleteUser) 

router.get('/allusers',  allUser);

// authorize(['admin']),
export default router;