const e = require('express');
const { pool } = require('./conn');

async function checkemail(email) {
    const conn = await pool.getConnection();
    try{
        const rows = await conn.query("SELECT * FROM users WHERE email=?" ,[email])
        return rows[0] || null
    }finally{
        conn.release();
    }
};

async function checkid(id) {
    const conn = await pool.getConnection();
    try{
        const rows = await conn.query("SELECT * FROM users WHERE id=?" , [id])
        return rows[0] || null
    }finally{
        conn.release();
    }
};

async function createuser(email, password, first_name, last_name) {
    const conn = await pool.getConnection();
    try {
        const result = await conn.query(
            "INSERT INTO users (email, password, first_name, last_name,  role) VALUES (?, ?, ?, ?, ?)",
            [email, password, first_name, last_name, 'user']
        );
        return result.insertId;
    } finally {
        conn.release();
    }
}
async function updateuser(id , email , password , first_name , last_name) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET emai; = ? , password = ? , first_name = ? , last_name = ? WHERE id=?",
            [email , password , first_name , last_name]
        );
    }finally{
        conn.release();
    }
};

async function upload(avatar, id) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET avatar = ? WHERE id=?",
            [avatar , id]
        );
    }finally{
        conn.release();
    }
};

async function updateuserNoPassword(id, email, first_name, last_name) {
    const conn = await pool.getConnection();
    try {
        await conn.query(
            "UPDATE users SET email = ?, first_name = ?, last_name = ? WHERE id = ?",
            [email, first_name, last_name, id]
        );
    } finally {
        conn.release();
    }
}

async function list() {
    const conn = await pool.getConnection();
    try{
        return await conn.query(
            "SELECT id,email , password , first_name , last_name ,role , avatar FROM users ORDER BY id ASC"
        );
    }finally{
        conn.release();
    }   
};

async function updaterole(id , role) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET role = ? WHERE id=?" , [role , id]
        );
    }finally{
        conn.release();
    }
};

async function deleteuser(id) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "DELETE FROM users  WHERE id=?", [id]
        );
    }finally{
        conn.release()
    }
    
}

module.exports = { checkemail , checkid , createuser,updateuser , upload , updateuserNoPassword , list , updaterole , deleteuser}