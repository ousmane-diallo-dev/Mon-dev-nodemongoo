// rechercher.js
require("./index");
const Utilisateur = require("./models/utilisateur");

const nomRecherche = "Bah"; // Change ici le nom à chercher

Utilisateur.find({ nom: nomRecherche })
  .then(users => {
    if (users.length === 0) {
      console.log(`Aucun utilisateur trouvé avec le nom "${nomRecherche}"`);
    }else {
      console.log(`Utilisateurs trouvés avec le nom "${nomRecherche}":`);
      users.forEach(user => {
        console.log(`Nom: ${user.nom}, Email: ${user.email}, Âge: ${user.age}`);
      });
    }
  })
  .catch(err => console.error("Erreur lors de la recherche :", err.message));