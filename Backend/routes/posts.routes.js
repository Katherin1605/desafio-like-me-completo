import { Router } from 'express';
import { getPosts, addPost, setLike, deletePost } from '../src/controllers/posts.controller.js';
const router = Router()

router.get('/posts', getPosts);

router.post('/posts', addPost);

router.put('/posts/like/:id', setLike);

router.delete('/posts/:id', deletePost);


export default router;