// Importation du framework Express pour créer le serveur
const express = require('express');

// Importation de dotenv pour gérer les variables d’environnement depuis un fichier .env
const dotenv = require('dotenv');

// Importation des routes d’authentification depuis le fichier ./routes/auth
const authRoutes = require('./routes/auth'); 

// Chargement des variables d’environnement (ex. PORT, JWT_SECRET)
dotenv.config();

// Initialisation de l’application Express
const app = express();

// Middleware pour parser les requêtes JSON (nécessaire pour accéder à req.body)
app.use(express.json()); 

// Montage des routes d’authentification sous le préfixe /auth
// Exemple : POST /auth/register ou /auth/login
app.use('/auth', authRoutes); 

// Définition du port d’écoute du serveur (priorité à la variable d’environnement)
const PORT = process.env.PORT || 3000;

// Lancement du serveur Express sur le port défini
app.listen(PORT, () => {
  console.log(` Serveur lancé sur http://localhost:${PORT}`);
});
