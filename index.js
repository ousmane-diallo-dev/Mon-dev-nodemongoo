const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/MaBases', {
  useNewUrlParser : true,
  useUnifiedTopology : true
})
.then(() => {
  console.log("✅ Connexion à MongoDB avec succès!");
})
.catch(err => console.error("❌ Erreur de connexion : ", err));
