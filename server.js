require('dotenv').config();
const express = require("express");
const connectDB = require("./config/connect");

//creation de serveur de l'application 
const app = express();
app.use(express.json());

//port
const port = process.env.PORT;

//connexion à la base de données 
connectDB();

//route de formateur
app.use('/instructor', require('./routes/InstructeurRoute'));

//route de cours
app.use('/course', require('./routes/CoursRoute'));

app.use(express.json())

// Démarrage du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});