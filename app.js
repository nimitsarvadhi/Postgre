const express = require('express')
const app = express()
const pool = require('./db')
app.use(express.json());
app.post('/', async(req,res)=>{
    try{
        const {name,age,email} = req.body
        const result = await pool.query(`
            INSERT INTO users(name,age,email) VALUES ($1,$2,$3) RETURNING *`, [name,age,email])
            res.status(201).json(result.rows[0])
    }
    catch(err){
        res.status(500).json({error : err.message})
    }
})
app.get("/", async (req,res)=>{
    try{
        let result = await pool.query(`SELECT * FROM users`)
        res.json(result.rows)
    }
    catch (err){
        res.status(500).json({error : err.message})
    }
})
app.get("/:id", async (req,res)=>{
    let { id } = req.params
    try{
        let result = await pool.query(`SELECT * FROM users WHERE id=${id}`)
        res.json(result.rows)
    }
    catch (err){
        res.status(500).json({error : err.message})
    }
})
app.put('/:id', async(req,res)=>{
    try{
        const {name,age,email} = req.body
        const result = await pool.query(
      `UPDATE users
       SET name = $1, email = $2, age = $3
       WHERE id = $4
       RETURNING *`,
      [name, email, age, req.params.id]
    );
            res.status(201).json(result.rows[0])
    }
    catch(err){
        res.status(500).json({error : err.message})
    }
})
app.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.listen(3030, ()=>{
    console.log("Connecting to server..!!\n Connected to server")
})