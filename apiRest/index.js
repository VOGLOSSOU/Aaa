const express = require("express");
const cors = require('cors');
const session = require("express-session");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
const port = 3000;

// Configuration de session
app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Assurez-vous que secure est false pour le développement local
}));

const corsOptions = {
  origin: 'http://localhost',
  credentials: true
};

app.use(cors(corsOptions));

// Configuration de express-session
app.use(session({
  secret: 'votre_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 } // Durée de vie de la session en millisecondes (1 heure)
}));

// Middleware pour permettre les requêtes CORS
app.use(function(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Middleware pour analyser les corps de requête JSON
app.use(bodyParser.json());

// Route d'accueil
app.get("/", (req, res) => {
  res.json({ message: `Notre application marche bien sur le port ${port}` });
});

const users = require("./routes/users")
app.use("/users" , users)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});