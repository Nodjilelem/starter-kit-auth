// On importe la bibliothèque jsonwebtoken pour gérer les tokens JWT
const jwt = require('jsonwebtoken');

// Middleware de vérification du token JWT
function verifyToken(req, res, next) {
  // Étape 1 : Récupération de l'en-tête Authorization
  const authHeader = req.headers['authorization'];

  // Si aucun en-tête Authorization n'est présent, on refuse l'accès
  if (!authHeader) {
    return res.status(401).json({ error: 'Token manquant.' });
  }

  // Extraction du token depuis l'en-tête
  // Le format attendu est : "Bearer <token>"
  const token = authHeader.split(' ')[1];

  // Si le format est incorrect (ex. pas de "Bearer" ou token vide), on refuse
  if (!token) {
    return res.status(401).json({ error: 'Format du token invalide.' });
  }

  try {
    // Vérification du token avec la clé secrète
    // Si le token est valide, on obtient les données encodées (payload)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Étape 4 : Injection des données utilisateur dans la requête
    // Cela permet aux routes suivantes d'accéder à req.user
    req.user = decoded;

    // Étape 5 : Passage au middleware ou contrôleur suivant
    next();
  } catch (err) {
    // Si le token est invalide ou expiré, on renvoie une erreur 403
    return res.status(403).json({ error: 'Token invalide ou expiré.' });
  }
}

// Export du middleware pour l'utiliser dans d'autres fichiers
module.exports = verifyToken;
