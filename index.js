// 1
// Import des dépendances principales
const express = require('express');
const path = require('path');
// 2
// Chargement des variables d'environnement depuis .env (si présent)
require('dotenv').config();
// 3
// Initialisation de l'application Express
const app = express();
// ----------------------------------------------------
// 6 Configuration des middlewares
// - Définition du moteur de templates (EJS)
app.set("view engine", "ejs");
// - Emplacement des vues (dossier ./views)
app.set("views", path.join(__dirname, "views"));
// - Exposition des fichiers statiques (CSS, images) depuis ./public
app.use(express.static(path.join(__dirname, 'public')));
// - Middleware personnalisé pour autoriser l'accès selon les horaires (voir ./middlewares/disponible.js)
const disponible = require('./middleware/disponibles');
app.use(disponible);
// ----------------------------------------------------

// 7 routes
// route test
// app.get('/test', (req, res) => {
//     res.end('Hello Express')
// })
// Routes principales de l'application
// Page d'accueil
app.get('/', (req, res) => {
    res.render('home')
});
// Page « Nous contacter »
app.get('/contact', (req, res) => {
    res.render('contact')
});
// Page « Nos services »
app.get('/services', (req, res) => {
    res.render('services')
});

// ------------------------ fin des routes -------------------------
// 4 Lecture du port depuis l'environnement ou valeur par défaut
const PORT = process.env.PORT || 3000;
// 5 Lancement du serveur
app.listen(PORT, (err) => {
    if (err) {
        console.log("erreur ", err);
        return;
    }
    console.log(`Server is running on http://localhost:${PORT}`);
});