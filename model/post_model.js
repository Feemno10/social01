const { pool } = require('./conn');

exports.createpost = async (user_id , content)=>{
    const conn = await pool.getConnection()
    try{
        await conn.query (
            "INSERT INTO posts (user_id , content) VALUES (?,?)",[user_id ,content ]
        );
    }finally{
        conn.release();
    }
};

exports.getMypost = async (user_id)=>{
    const conn = await pool.getConnection();
    try{
        return await conn.query(
            "SELECT * FROM posts WHERE user_id = ? ORDER BY id DESC",[user_id] 
        );
    }finally{
        conn.release();
    }
};
exports.getPostById = async (id) => {
    const conn = await pool.getConnection();
    try {
        const rows = await conn.query(
            "SELECT * FROM posts WHERE id = ?",
            [id]
        );
        return rows[0] || null;
    } finally {
        conn.release();
    }
};

exports.updatePost = async (id, content) => {
    const conn = await pool.getConnection();
    try {
        await conn.query(
            "UPDATE posts SET content = ? WHERE id = ?",
            [content, id]
        );
    } finally {
        conn.release();
    }
};


exports.deletepost = async (id)=>{
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "DELETE FROM posts WHERE id=?" , [id]
        );
    }finally{
        conn.release();
    }
};

exports.getPostById = async (id) => {
    const conn = await pool.getConnection();
    try {
        const rows = await conn.query(
            "SELECT * FROM posts WHERE id = ?",
            [id]
        );
        return rows[0];
    } finally {
        conn.release();
    }
};

