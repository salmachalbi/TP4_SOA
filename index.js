const express = require('express');
const db = require('./database');
const session = require('express-session');
const Keycloak = require('keycloak-connect');
const memoryStore = new session.MemoryStore();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(session({
secret: 'api-secret',
resave: false,
saveUninitialized: true,
store: memoryStore
}));
// Configuration de Keycloak
const keycloak = new Keycloak({ store: memoryStore }, './keycloak-config.json');
app.use(keycloak.middleware());
// Exemple : Protéger une route avec Keycloak
app.get('/secure', keycloak.protect(), (req, res) => {
res.json({ message: 'Vous êtes authentifié !' });
});
// Route GET toutes les personnes 
app.get('/personnes', keycloak.protect(), (req, res) => { // Protéger la route avec Keycloak
db.all("SELECT * FROM personnes", [], (err, rows) => {
if (err) {
res.status(400).json({ "error": err.message });
return;
}
res.json({ "message": "success", "data": rows });
});
});

// Récupérer une personne par ID
app.get("/personnes/:id", keycloak.protect(), (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM personnes WHERE id = ?", [id], (err, row) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({ "message": "success", "data": row });
    });
});

// Créer une nouvelle personne avec adresse 
app.post("/personnes", keycloak.protect(), (req, res) => {
    const { nom, adresse } = req.body;  // Récupérer nom et adresse du corps de la requête
    db.run('INSERT INTO personnes (nom, adresse) VALUES (?, ?)', 
        [nom, adresse], 
        function(err) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ 
                "message": "success", 
                "data": { id: this.lastID } 
            });
    });
});

// Mettre à jour une personne avec adresse
app.put('/personnes/:id', keycloak.protect(), (req, res) => {
    const id = req.params.id;
    const { nom, adresse } = req.body;
    db.run(`UPDATE personnes SET nom = ?, adresse = ? WHERE id = ?`, 
        [nom, adresse, id], 
        function(err) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ "message": "success" });
    });
});

// Supprimer une personne
app.delete('/personnes/:id', keycloak.protect(), (req, res) => {
    const id = req.params.id;
    db.run(`DELETE FROM personnes WHERE id = ?`, id, function(err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({ "message": "success" });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});