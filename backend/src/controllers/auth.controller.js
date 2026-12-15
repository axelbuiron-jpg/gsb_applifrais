const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const Visiteur = require("../models/visiteur.model");
const AppError = require("../utils/AppError");

const inscriptionSchema = z.object({
    nom: z.string().trim().min(1).max(80),
    prenom: z.string().trim().min(1).max(80),
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(8).max(128),
    role: z.enum(["visiteur", "comptable"]).default("visiteur"),
});

const loginSchema = z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1),
});

function profil(visiteur) {
    return {
        id: visiteur._id,
        nom: visiteur.nom,
        prenom: visiteur.prenom,
        role: visiteur.role,
        roleDemande: visiteur.roleDemande || visiteur.role,
        statutCompte: visiteur.statutCompte || "valide",
    };
}

function creerSession(visiteur) {
    const token = jwt.sign({ sub: visiteur._id, role: visiteur.role },
        process.env.JWT_SECRET, { expiresIn: "8h" });
    return {
        token,
        visiteur: profil(visiteur),
    };
}

exports.login = async (req, res) => {
    const { email, password } = loginSchema.parse(req.body); // ① valide -> bloque l'injection
    const v = await Visiteur.findOne({ email }); // ② cherche par email
    if (!v || !(await bcrypt.compare(password, v.motDePasseHash)))
        throw new AppError("Identifiants invalides", 401); // ③ même message dans les 2 cas
    res.json(creerSession(v));
};

exports.inscrire = async (req, res) => {
    const donnees = inscriptionSchema.parse(req.body);

    if (await Visiteur.exists({ email: donnees.email })) {
        throw new AppError("Un compte existe déjà avec cette adresse e-mail", 409);
    }

    const visiteur = await Visiteur.create({
        nom: donnees.nom,
        prenom: donnees.prenom,
        email: donnees.email,
        motDePasseHash: await bcrypt.hash(donnees.password, 12),
        role: "visiteur",
        roleDemande: donnees.role,
        statutCompte: donnees.role === "comptable" ? "en_attente" : "valide",
    });
    res.status(201).json(creerSession(visiteur));
};

async function trouverUtilisateur(id) {
    const visiteur = await Visiteur.findById(id);
    if (!visiteur) throw new AppError("Compte introuvable", 401);
    return visiteur;
}

exports.moi = async (req, res) => {
    res.json(profil(await trouverUtilisateur(req.user.id)));
};

exports.refresh = async (req, res) => {
    res.json(creerSession(await trouverUtilisateur(req.user.id)));
};

exports.listerComptesEnAttente = async (req, res) => {
    const comptes = await Visiteur.find({
        role: "visiteur",
        roleDemande: "comptable",
        statutCompte: "en_attente",
    })
        .select("nom prenom email createdAt")
        .sort({ createdAt: 1 });
    res.json(comptes);
};

exports.validerCompteComptable = async (req, res) => {
    const compte = await Visiteur.findOneAndUpdate({
        _id: req.params.id,
        role: "visiteur",
        roleDemande: "comptable",
        statutCompte: "en_attente",
    }, {
        role: "comptable",
        statutCompte: "valide",
    }, { new: true });

    if (!compte) throw new AppError("Compte comptable introuvable ou déjà validé", 404);
    res.json(profil(compte));
};

exports.refuserCompteComptable = async (req, res) => {
    const compte = await Visiteur.findOneAndDelete({
        _id: req.params.id,
        role: "visiteur",
        roleDemande: "comptable",
        statutCompte: "en_attente",
    });

    if (!compte) throw new AppError("Compte comptable introuvable ou déjà traité", 404);
    res.status(204).end();
};