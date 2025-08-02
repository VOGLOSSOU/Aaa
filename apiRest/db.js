const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root", 
  password: "", 
  database: "click4help"
});

db.connect(err => {
  if (err) {
    console.error("Erreur de connexion à la base de données:", err.stack);
    return;
  }
  console.log("Connecté à la base de données avec l'ID", db.threadId);
});

module.exports = db;