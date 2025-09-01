require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.get('/diplomes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM diplomes');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erreur serveur');
  }
});

app.post('/diplomes', async (req, res) => {
  const { nom_etudiant, email_etudiant, diplome, annee_obtention } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO diplomes (nom_etudiant,email_etudiant,diplome,annee_obtention) VALUES ($1,$2,$3,$4) RETURNING *',
      [nom_etudiant, email_etudiant, diplome, annee_obtention]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Erreur serveur');
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur le port ${PORT}`));
