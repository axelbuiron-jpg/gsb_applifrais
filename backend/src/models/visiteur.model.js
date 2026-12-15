const mongoose = require("mongoose");

const visiteurSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    motDePasseHash: { type: String, required: true },
    role: { type: String, enum: ["visiteur", "comptable"], default: "visiteur" },
    roleDemande: { type: String, enum: ["visiteur", "comptable"], default: "visiteur" },
    statutCompte: { type: String, enum: ["en_attente", "valide"], default: "valide" },
    ville: { type: String },
}, { timestamps: true });
module.exports = mongoose.model("Visiteur", visiteurSchema);