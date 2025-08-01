// supprimer.js
require("./index");
const Utilisateur = require("./models/utilisateur");

const id = "REMPLACE_PAR_ID"; // Mets ici l’_id réel à supprimer
/*const id = "6881608ebeb6dbc47d04f39f"; // Mets ici l’_id réel à supprimer*/


Utilisateur.findByIdAndDelete(id)
  .then(user => {
    if (!user) return console.log("⛔ Utilisateur introuvable");
    console.log("🗑 Utilisateur supprimé :", user);
  })
  .catch(err => console.error("❌ Erreur de suppression :", err.message));
