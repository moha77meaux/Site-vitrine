# 🚛 Débarras & Transport Île-de-France — Site Vitrine

Site professionnel complet avec formulaire de devis, galerie avant/après et design responsive.

---

## 📁 Structure du projet

```
debarras-transport/
├── public/
│   └── index.html      ← Le site complet (HTML/CSS/JS)
├── server.js           ← Serveur Express (Node.js)
├── package.json        ← Dépendances
├── railway.json        ← Configuration Railway
├── .gitignore
└── README.md
```

---

## 🚀 Déploiement sur Railway (étape par étape)

### Étape 1 — Créer un compte GitHub
Si tu n'en as pas, va sur https://github.com et crée un compte gratuit.

### Étape 2 — Créer un repository GitHub
1. Clique sur **"New repository"**
2. Nom : `debarras-transport`
3. Laisse tout par défaut → **"Create repository"**

### Étape 3 — Uploader les fichiers
1. Dans ton repo GitHub, clique **"Add file" → "Upload files"**
2. Glisse-dépose TOUS les fichiers de ce dossier
3. Clique **"Commit changes"**
4. ⚠️ Le dossier `public/` avec `index.html` doit être inclus

### Étape 4 — Déployer sur Railway
1. Va sur https://railway.app → crée un compte gratuit
2. Clique **"New Project"**
3. Choisis **"Deploy from GitHub repo"**
4. Sélectionne ton repo `debarras-transport`
5. Railway détecte automatiquement Node.js et lance le build
6. En 2-3 minutes → ton site est en ligne ! 🎉

### Étape 5 — Obtenir ton URL
1. Dans ton projet Railway, clique sur **"Settings"**
2. Dans **"Domains"**, clique **"Generate Domain"**
3. Tu obtiens une URL du type : `https://debarras-transport-xxx.up.railway.app`

---

## ✏️ Personnalisation rapide

### Changer le numéro de téléphone
Dans `public/index.html`, remplace TOUTES les occurrences de :
- `06 12 34 56 78` → ton vrai numéro
- `33612345678` → ton numéro WhatsApp format international (sans le +)

### Changer l'email
Remplace `contact@debarras-transport-idf.fr` par ton vrai email.

### Changer les photos (avant/après)
Dans le code HTML, les URLs `images.unsplash.com` peuvent être remplacées par tes propres photos.
Upload tes photos dans le dossier `public/images/` et utilise `/images/ma-photo.jpg`.

### Changer les avis clients
Cherche `Karim B.`, `Sophie L.`, `Yacine D.` et modifie les noms, villes et textes.

---

## 📧 Recevoir les demandes de devis par email (optionnel)

Pour recevoir un email à chaque devis :

1. Installe nodemailer :
   ```
   npm install nodemailer
   ```

2. Dans Railway, ajoute ces variables d'environnement :
   - `SMTP_HOST` = smtp.gmail.com
   - `SMTP_USER` = ton_email@gmail.com
   - `SMTP_PASS` = ton_mot_de_passe_application_gmail

3. Décommente le bloc nodemailer dans `server.js`

> Pour l'instant, les demandes s'affichent dans les **Logs Railway** (onglet "Logs" de ton projet).

---

## 🔧 Tester en local (sur ton PC)

```bash
npm install
npm start
```
Puis ouvre http://localhost:3000

---

**© 2025 — Débarras & Transport Île-de-France**
