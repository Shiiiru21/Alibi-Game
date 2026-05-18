# ALIBI — Jeu d'interrogatoire multijoueur

> Inspiré de Squeezie Alibi · Node.js + Socket.io

## 🚀 Lancer en local

```bash
cd alibi-game
npm install
node server.js
# → http://localhost:3000
```

---

## ☁️ Déployer sur Render (gratuit)

1. **Pusher le code sur GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Alibi Game"
   git remote add origin https://github.com/TON_USER/alibi-game.git
   git push -u origin main
   ```

2. **Créer un service sur [render.com](https://render.com)**
   - Connectez votre compte GitHub
   - New → **Web Service**
   - Sélectionnez votre repo `alibi-game`
   - Build command : `npm install`
   - Start command : `node server.js`
   - Plan : **Free**
   - Cliquez **Deploy**

3. **Votre jeu sera disponible à** :  
   `https://alibi-game.onrender.com` (ou similaire)

---

## 🎮 Comment jouer

### Mode Duo (2 joueurs)
1. Joueur 1 crée une partie → reçoit un code à 4 lettres
2. Joueur 2 rejoint avec le code
3. L'hôte clique **Lancer la partie**
4. L'accusation s'affiche 12 secondes
5. L'inspecteur pose des questions une par une
6. Chaque joueur répond **sans voir la réponse de l'autre**
7. 🟢 Vert = même réponse · 🔴 Rouge = réponses différentes

### Mode Équipe (4 joueurs)
1. Créez une partie en mode Équipe
2. Les 4 joueurs rejoignent et choisissent leur équipe (A ou B)
3. Même principe, mais les équipes s'affrontent
4. Si votre équipe se trompe → **le mur s'ouvre 15 secondes** pour voir la réponse de votre coéquipier

---

## 📁 Structure
```
alibi-game/
├── server.js        # Serveur Node.js + Socket.io
├── package.json
├── render.yaml      # Config déploiement Render
└── public/
    ├── index.html   # Accueil + lobby
    ├── game.html    # Écran de jeu
    ├── style.css    # Design dark premium
    └── game.js      # Logique client
```
