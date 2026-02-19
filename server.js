const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

// Crear base de datos SQLite
const db = new sqlite3.Database('./database/db.sqlite');

// Crear tabla si no existe
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        passenger TEXT,
        airline TEXT,
        reservation TEXT,
        data TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

// LOGIN SIMPLE
app.post('/login', (req,res)=>{
    const {user, pass} = req.body;

    if(user === "admin" && pass === "12345"){
        res.json({success:true});
    } else {
        res.json({success:false});
    }
});

// GUARDAR BOLETO
app.post('/save-ticket',(req,res)=>{
    const {passenger, airline, reservation, data} = req.body;

    db.run(`INSERT INTO tickets (passenger, airline, reservati
