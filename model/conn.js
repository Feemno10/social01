const pool = require('../config/db');

async function withTx(social01) {
    let conn
    try{
        conn = await pool.getConnection();
        await conn.beginTransaction();
        const result = await social01(conn);
        await conn.commit();
        return result ; 
    }catch(e){
        console.log(e);
        if(conn) await conn.rollback();
        throw e;
    }finally{
        if(conn) conn.release();
    }
    
}

module.exports = { withTx , pool};