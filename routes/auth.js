// Importation du module Express
const express = require('express');

// Création d’un routeur Express pour définir des routes modulaires
const router = express.Router();

// Route POST pour l’enregistrement d’un utilisateur
router.post('/register', (req, res) => {
  // Extraction des données envoyées dans le corps de la requête
  const { username, email, password } = req.body;

  // Vérification que tous les champs requis sont présents
  if (!username || !email || !password) {
    // Si un champ est manquant, on renvoie une erreur 400 (Bad Request)
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  // Si tous les champs sont présents, on renvoie une réponse de succès
  res.status(201).json({
    message: `Utilisateur ${username} enregistré.`,
    data: { username, email } // On ne renvoie pas le mot de passe pour des raisons de sécurité
  });
});

// Exportation du routeur pour l’utiliser dans l’application principale
module.exports = router;
