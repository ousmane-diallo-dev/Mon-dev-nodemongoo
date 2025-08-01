// modifier.js
require("./index");
const Utilisateur = require("./models/utilisateur");

const id = "REMPLACE_PAR_ID"; // Mets ici l’_id réel d’un utilisateur
/*const id = "688164b4de667e97768554d0"; // Mets ici l’_id réel d’un utilisateur*/



Utilisateur.findByIdAndUpdate(
  id,
  { nom: "Ousmane", age: 30 },
  { new: true }
)
  .then(user => {
    if (!user) return console.log("⛔ Utilisateur non trouvé");
    console.log("✅ Utilisateur mis à jour :", user);
  })
  .catch(err => console.error("❌ Erreur de mise à jour :", err.message));
