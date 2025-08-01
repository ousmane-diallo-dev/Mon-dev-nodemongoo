// compter.js
require("./index");
const Utilisateur = require("./models/utilisateur");

Utilisateur.countDocuments()
  .then(count => {
    console.log(`Nombre total d'utilisateurs : ${count}`);
  })
  .catch(err => {
    console.error("Erreur lors du comptage des utilisateurs :", err.message);
  });