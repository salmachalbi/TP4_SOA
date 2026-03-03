# TP4 - Création d'une API RESTful avec Express JS

**Matière** : SoA et Microservices  
**Enseignant** : Dr. Salah Gontara  
**Étudiante** : Salma  
**Classe** : 4Info  
**Année** : 2025/2026

## Objectifs du TP 
- Création d'une API REST avec Express JS
- Utilisation des bonnes pratiques pour les API RESTful

## Outils utilisés
- Node.js
- Express.js
- SQLite3

## Étapes réalisées 

### Étape 1 : Initialisation du projet
- Création dossier
- npm init -y
- npm install express sqlite3

### Étape 2 : Configuration de SQLite3
- Fichier database.js créé
- Connexion à maBaseDeDonnees.sqlite
- Table personnes (id, nom)
- Insertion initiale : Bob, Alice, Charlie

### Étape 3 : Mise en place de l'API
- Fichier index.js
- Route GET / : message "Registre de personnes! Choisissez le bon routage!"
- Route GET /personnes : retourne toutes les personnes (success + data)

## Comment lancer
```bash
npm install
node index.js