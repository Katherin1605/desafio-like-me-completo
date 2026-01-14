import pool from '../../db/config.js';

//GET

export const getPostsModel = async () => {
    const query = 'SELECT * FROM posts';
    const result = await pool.query(query);
    return result.rows;
};

//POST

export const addPostModel = async ({titulo, img, descripcion}) => {
    const sqlQuery = {
        text: 'INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4)',
        values: [titulo, img, descripcion, 0],
    };
    const result = await pool.query(sqlQuery);
   return result.rows;
};

//PUT

export const setLikeModel = async ({likes, id}) => {
    const sqlQuery = {
        text: 'UPDATE posts SET likes = likes + $1 WHERE id = $2 RETURNING *',
        values: [likes, id],
    };
    const result = await pool.query(sqlQuery);
    console.log(result)
    return result.rows[0]
}

//DELETE

export const deletePostModel = async (id) => {
    const sqlQuery = {
        text: 'DELETE FROM posts WHERE id = $1',
        values: [id],
    };
    const result = await pool.query(sqlQuery);
    return result.rowCount
}



