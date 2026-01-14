import { getPostsModel, addPostModel, setLikeModel, deletePostModel } from './../models/posts.model.js';

//GET
export const getPosts = async (req, res) => {
    try {
        const posts = await getPostsModel()
        res.status(200).json({ posts })
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los posts' });
    }
}

//POST
export const addPost = async (req, res) => {
    try {
        const { titulo, img, descripcion, likes } = req.body
        const newPost = await addPostModel({ titulo, img, descripcion, likes })
        res.status(201).json({ posts: newPost });
    } catch (error) {
        res.status(500).json({ error: 'Error al agregar el post' });
    }
}

//PUT
export const setLike = async (req, res) => {
    try {
        const { id } = req.params
        const like = await setLikeModel({likes: 1, id})
        return res.status(201).json({ posts: like })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error al actualizar el post' })
    }
}

//DELETE
export const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        const post = await deletePostModel(id)
        res.status(200).json({ message: 'Post eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el post' });
    }
}