import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import PostRouter from './routes/posts.routes.js';

const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(cors());

app.use(PostRouter)

app.listen(PORT, () => {
    console.log(`🔥 Server running on port http://localhost:${PORT}`)
})