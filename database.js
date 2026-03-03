const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./maBaseDeDonnees.sqlite', sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Connecté à la base de données SQLite.');
        
        // Nouvelle structure avec adresse
        db.run(`CREATE TABLE IF NOT EXISTS personnes (
            id INTEGER PRIMARY KEY AUTOINCREMENT, 
            nom TEXT NOT NULL, 
            adresse TEXT
        )`, (err) => {
            if (err) {
                console.error(err.message);
            } else {
                console.log('Table créée avec adresse');
                
                // Insertion de données initiales avec adresses
                const personnes = [
                    { nom: 'Bob', adresse: '123 Rue de Paris' },
                    { nom: 'Alice', adresse: '456 Avenue des Fleurs' },
                    { nom: 'Charlie', adresse: '789 Boulevard Saint-Michel' }
                ];
                
                personnes.forEach((p) => {
                    db.run('INSERT INTO personnes (nom, adresse) VALUES (?, ?)', 
                        [p.nom, p.adresse], 
                        (err) => {
                            if (err) console.error(err.message);
                        }
                    );
                });
                console.log('Données initiales avec adresses insérées');
            }
        });
    }
});

module.exports = db;