// ajouter.js
require("./index");
const Utilisateur = require("./models/utilisateur");

const nouvelUtilisateur = new Utilisateur({
  nom: "Kadiatou",
  email: "kadi@example.com",
  age: 29
});

nouvelUtilisateur.save()
.then(user => {
    console.log("✅ Utilisateur ajouté :", user);
  })
  .catch(err => {
    console.error(" Erreur :", err.message);
  });  