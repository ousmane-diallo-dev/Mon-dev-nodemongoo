// lire.js
require("./index");
const Utilisateur = require("./models/utilisateur");

Utilisateur.find()
  .then(utilisateurs => {
    console.log("📋 Liste des utilisateurs :");
    utilisateurs.forEach(user => {
      console.log(`Nom: ${user.nom}, Email: ${user.email}, Âge: ${user.age}`);
    });
  })
  .catch(err => console.error("❌ Erreur de lecture :", err.message));

