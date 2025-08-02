const express = require("express");
const cors = require('cors');
const session = require("express-session");
const router = express.Router();
const db = require("../db");

// Middleware pour parser le JSON des requêtes
router.use(express.json());

// Configuration de session
router.use(session({
    secret: 'votre_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 3600000 } // Assurez-vous que secure est false pour le développement local
}));

const corsOptions = {
    origin: 'http://localhost',
    credentials: true
};

// Utilisation de cors middleware
router.use(cors(corsOptions));

// Route pour récupérer tous les utilisateurs (exemple)
router.get("/", (req, res) => {
    db.query("SELECT * FROM users", (err, rows, fields) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(rows);
    });
});

// Route pour récupérer un utilisateur par ID (exemple)
router.get("/:id", (req, res) => {
    const id = req.params.id;
    db.query("SELECT * FROM users WHERE id = ?", [id], (err, rows, fields) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(rows);
    });
});

// Route pour ajouter un utilisateur
router.post("/addUser", (req, res) => {
    const { fullname, email, telephone, bloodType, locality, password } = req.body;
    console.log(req.body);
    // Vérification des champs requis
    if (!fullname || !email || !telephone || !bloodType || !locality || !password) {
        return res.status(400).json({ error: "Tous les champs sont requis" });
    }

    const query = "INSERT INTO users (fullname, email, telephone, bloodType, locality, password) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [fullname, email, telephone, bloodType, locality, password];

    db.query(query, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ message: "Utilisateur ajouté avec succès", id: result.insertId });
    });
});

// Route pour ajouter une urgence
router.post("/addUrgence", (req, res) => {
    const { telUrgent, adressUrgent, commune } = req.body;
    console.log(req.body);
    // Vérification des champs requis
    if (!telUrgent || !adressUrgent || !commune) {
        return res.status(400).json({ error: "Tous les champs sont requis" });
    }

    const query = "INSERT INTO urgence (telUrgent, adressUrgent, commune) VALUES (?, ?, ?)";
    const values = [telUrgent, adressUrgent, commune];

    db.query(query, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ message: "Urgence ajoutée avec succès", id: result.insertId });
    });
});

// Route pour le login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Tous les champs sont requis" });
    }

    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (rows.length === 0) {
            return res.status(401).json({ message: "Identifiants incorrects" });
        }

        const user = rows[0];
        if (user.password === password) {
            const userId = user.id; // Récupération dynamique de l'userId
            req.session.userId = userId;
            console.log('Session après connexion:', req.session); // Ajout du log
            return res.status(200).json({ message: "Authentification réussie", userId: userId });
        } else {
            return res.status(401).json({ message: "Identifiants incorrects" });
        }
    });
});

// Route pour récupérer les informations de profil
router.get("/profile", (req, res) => {
    if (req.session.userId) {
        const userId = req.session.userId;
        // Récupérer les informations de l'utilisateur depuis la base de données
        const query = "SELECT fullname, email, telephone, locality FROM users WHERE id = ?";
        db.query(query, [userId], (err, rows) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (rows.length === 0) {
                return res.status(404).json({ error: "Utilisateur non trouvé" });
            }
            const user = rows[0];
            res.json({
                fullname: user.fullname,
                email: user.email,
                telephone: user.telephone,
                locality: user.locality
            });
        });
    } else {
        res.status(401).json({ error: "Non autorisé" });
    }
});

// Route pour vérifier le statut de connexion
router.get("/checkLoginStatus", (req, res) => {
    if (req.session.userId) {
        res.json({ userId: req.session.userId });
    } else {
        res.json({ userId: null });
    }
});

module.exports = router;
