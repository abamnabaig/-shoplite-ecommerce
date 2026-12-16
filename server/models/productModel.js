const {pool}=require('../config/db');
exports.list=async(w,v,s,l,o)=>{const count=await pool.query(`SELECT COUNT(*)::int total FROM products ${w}`,v);const rows=await pool.query(`SELECT * FROM products ${w} ORDER BY ${s} LIMIT $${v.length+1} OFFSET $${v.length+2}`,[...v,l,o]);return {rows:rows.rows,total:count.rows[0].total}};
exports.one=async id=>(await pool.query('SELECT * FROM products WHERE id=$1',[id])).rows[0];
exports.create=async p=>(await pool.query('INSERT INTO products(title,description,price,category,image,stock,rating) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *',[p.title,p.description||null,p.price,p.category,p.image,p.stock??0,p.rating??0])).rows[0];
exports.update=async(id,p)=>(await pool.query('UPDATE products SET title=$1,description=$2,price=$3,category=$4,image=$5,stock=$6,rating=$7,updated_at=NOW() WHERE id=$8 RETURNING *',[p.title,p.description||null,p.price,p.category,p.image,p.stock??0,p.rating??0,id])).rows[0];
exports.remove=id=>pool.query('DELETE FROM products WHERE id=$1',[id]);
exports.categories=async()=>(await pool.query('SELECT DISTINCT category FROM products ORDER BY category')).rows.map(x=>x.category);
