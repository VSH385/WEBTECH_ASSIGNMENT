const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config();
const app = express();
app.use(express.json());

// Read connection details from environment variables (create a .env file)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'assignment_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create table route (run once)
app.get('/init', async (req,res)=>{
  try{
    const create = `CREATE TABLE IF NOT EXISTS contacts (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(200) NOT NULL,
      email VARCHAR(200) UNIQUE,
      phone VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`;
    await pool.query(create);
    res.json({ok:true, message:'Table ensured'});
  }catch(err){
    console.error(err);
    res.status(500).json({error:err.message});
  }
});

// CRUD
app.post('/contacts', async (req,res)=>{
  const {name,email,phone} = req.body;
  try{
    const [result] = await pool.query('INSERT INTO contacts (name,email,phone) VALUES (?,?,?)',[name,email,phone]);
    res.json({id: result.insertId, name, email, phone});
  }catch(err){ res.status(500).json({error: err.message}); }
});

app.get('/contacts', async (req,res)=>{
  try{
    const [rows] = await pool.query('SELECT * FROM contacts ORDER BY id DESC');
    res.json(rows);
  }catch(err){ res.status(500).json({error: err.message}); }
});

app.get('/contacts/:id', async (req,res)=>{
  try{
    const [rows] = await pool.query('SELECT * FROM contacts WHERE id=?',[req.params.id]);
    res.json(rows[0]||null);
  }catch(err){ res.status(500).json({error: err.message}); }
});

app.put('/contacts/:id', async (req,res)=>{
  const {name,email,phone} = req.body;
  try{
    await pool.query('UPDATE contacts SET name=?, email=?, phone=? WHERE id=?',[name,email,phone,req.params.id]);
    res.json({ok:true});
  }catch(err){ res.status(500).json({error: err.message}); }
});

app.delete('/contacts/:id', async (req,res)=>{
  try{
    await pool.query('DELETE FROM contacts WHERE id=?',[req.params.id]);
    res.json({ok:true});
  }catch(err){ res.status(500).json({error: err.message}); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
