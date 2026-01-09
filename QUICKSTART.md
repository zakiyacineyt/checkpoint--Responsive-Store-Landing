# 🛍️ Guide de Démarrage Rapide - Boutique Moderne

## 📋 Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Connexion internet (pour charger Tailwind CSS et Font Awesome)

## 🚀 Installation

### Méthode 1 : Ouverture Simple

1. Ouvrez le fichier `index.html` directement dans votre navigateur
2. C'est tout ! La page devrait s'afficher correctement

### Méthode 2 : Avec Serveur Local (Recommandé)

#### Option A : Python
```bash
cd "checkpoint- Responsive Store Landing"
python -m http.server 8000
```
Puis ouvrez : http://localhost:8000

#### Option B : Node.js (npx)
```bash
cd "checkpoint- Responsive Store Landing"
npx serve
```

#### Option C : Live Server (VS Code)
1. Installez l'extension "Live Server" dans VS Code
2. Clic droit sur `index.html` → "Open with Live Server"

## 📂 Structure du Projet

```
checkpoint- Responsive Store Landing/
│
├── 📄 index.html              # Page principale
├── 📄 README.md               # Documentation complète
├── 📄 QUICKSTART.md           # Ce fichier
├── 📄 package.json            # Configuration npm
├── 📄 .gitignore              # Fichiers à ignorer
│
├── 📁 css/
│   └── styles.css             # Styles personnalisés
│
├── 📁 js/
│   └── script.js              # JavaScript principal
│
├── 📁 images/
│   └── dubai.jpg              # Images du projet
│
├── 📁 assets/
│   └── icons/                 # Icônes et ressources
│
└── 📁 screenshots/            # Captures d'écran
```

## ✨ Fonctionnalités Principales

✅ **8 produits** avec images, prix, descriptions  
✅ **Section statistiques** avec compteurs animés  
✅ **3 témoignages clients** avec avatars  
✅ **FAQ interactive** avec accordéon  
✅ **Formulaire de contact** fonctionnel  
✅ **Newsletter** avec validation  
✅ **100% responsive** (mobile, tablette, desktop)  
✅ **Animations fluides** au scroll  
✅ **Menu mobile** avec hamburger  

## 🎨 Personnalisation Rapide

### Changer les Couleurs
Modifiez les variables dans `css/styles.css` :
```css
:root {
    --primary-color: #4f46e5;    /* Votre couleur */
    --secondary-color: #9333ea;  /* Votre couleur */
}
```

### Ajouter un Produit
Dupliquez une carte produit dans `index.html` et modifiez le contenu.

### Modifier les Images
Remplacez les URLs Unsplash ou ajoutez vos images dans le dossier `images/`.

## 🐛 Dépannage

**Le CSS ne se charge pas ?**
- Vérifiez que `css/styles.css` existe
- Vérifiez le chemin dans `index.html`

**Le JavaScript ne fonctionne pas ?**
- Vérifiez que `js/script.js` existe
- Ouvrez la console navigateur (F12) pour voir les erreurs

**Les images ne s'affichent pas ?**
- Vérifiez votre connexion internet (images Unsplash)
- Pour `dubai.jpg`, placez-le dans le dossier `images/`

## 📞 Support

Consultez le fichier `README.md` pour plus de détails.

## 🎓 Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)
- Tailwind CSS (CDN)
- Font Awesome (CDN)

---

**Bon développement ! 🚀**
