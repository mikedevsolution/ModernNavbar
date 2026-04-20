# Git Setup Guide

Suivez ces étapes pour pousser votre projet sur GitHub :

## Étape 1 : Initialiser le dépôt Git

```bash
cd /home/malik/programmation/animation\ 1
git init
```

## Étape 2 : Ajouter tous les fichiers

```bash
git add .
```

## Étape 3 : Premier commit

```bash
git commit -m "Initial commit: Modern Navbar with theme switching and animations"
```

## Étape 4 : Renommer la branche principale

```bash
git branch -M main
```

## Étape 5 : Ajouter l'origine distante

```bash
git remote add origin https://github.com/mikedevsolution/ModernNavbar.git
```

## Étape 6 : Pousser sur GitHub

```bash
git push -u origin main
```

---

## 📋 Checklist avant de pousser

✅ README.md créé  
✅ .gitignore créé  
✅ LICENSE créé  
✅ index.html finalisé  
✅ styles.css finalisé  
✅ script.js finalisé  
✅ Tous les commentaires en place  
✅ Code testé et fonctionnel  

## 🚀 Après le push initial

Pour les futures modifications :

```bash
git add .
git commit -m "Description de vos changements"
git push
```

---

**Bravo ! Votre projet est prêt pour GitHub ! 🎉**
