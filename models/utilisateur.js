// models/utilisateur.js
const mongoose = require("mongoose");

// Création du schéma utilisateur
const utilisateurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    default: 18
  },
  inscritLe: {
    type: Date,
    default: Date.now
  }
});

// Création du modèle
const Utilisateur = mongoose.model("Utilisateur", utilisateurSchema);

module.exports = Utilisateur;
