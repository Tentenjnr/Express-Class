import e from 'express';
import path from 'path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/PostRoutes.js';
import CommentRoutes from './routes/CommentRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = e();
dotenv.config();

const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(()=>console.log('Connected to MongoDB Successfully! 👀🐱‍🏍👍'))
    .catch((err)=>console.log('Error connecting to MongoDB:', err));

app.use(e.static('public'));

app.use(e.json());
app.use(e.urlencoded({extended:true}));
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5174", // ✅ match your frontend origin
    credentials: true
}));


app.get('/',(req,res)=>{
    res.sendFile(path.join(path.resolve(),'public','index.html'));
})

app.get('/about',(req,res)=>{
    res.sendFile(path.join(path.resolve(),'public','about.html'));
})

app.get('/register',(req,res)=>{
    res.sendFile(path.join(path.resolve(),'public','register.html'));
})


app.use('/users', userRoutes);

app.use('/posts', postRoutes);

app.use('/comments', CommentRoutes)



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})




export default app;

























