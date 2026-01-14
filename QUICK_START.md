# 🚀 MOVIBLE - Guide de Démarrage Rapide

## Accès à l'Application

L'application est déjà en cours d'exécution sur : **http://localhost:3000**

## 📱 Parcours Utilisateur (Client)

### Étape 1 : Découverte (première visite)
1. Écran Splash (1-2 secondes)
2. Onboarding explicatif
3. Cliquez sur "Commencer" pour accéder à l'accueil

### Étape 2 : Explorer le catalogue
1. Naviguez vers le "Catalogue"
2. Utilisez les filtres (Catégorie, Marque, Couleur, État)
3. Recherchez via la barre de recherche
4. Cliquez sur un produit pour voir les détails

### Étape 3 : Simuler
1. Sur la fiche produit, cliquez sur "Simuler"
2. Ajustez la durée (12, 24, 36 ou 48 mois)
3. Modifiez l'acompte si souhaité
4. Voyez la mensualité se mettre à jour automatiquement
5. Cliquez sur "Continuer"

### Étape 4 : Soumettre la demande
1. Remplissez vos informations personnelles
2. Indiquez votre adresse
3. Optionnel : Ajoutez vos infos professionnelles
4. Choisissez votre méthode de paiement Wave (Mobile Money ou Carte)
5. Acceptez les conditions
6. Cliquez sur "Soumettre ma demande"

### Étape 5 : Confirmation
1. Lisez les prochaines étapes
2. Retournez à l'accueil pour explorer d'autres produits

## 🔐 Parcours Admin

### Connexion
1. Allez sur : http://localhost:3000/admin
2. Identifiant : **admin**
3. Mot de passe : **movible2025**

### Dashboard
- Vue d'ensemble avec statistiques
- Nombre de produits, demandes, en attente, approuvés

### Gestion des Demandes
1. Cliquez sur l'onglet "Demandes"
2. Voyez toutes les demandes clients
3. Filtrez par statut (en attente, en cours, approuvé, rejeté)
4. Consultez les détails de chaque demande
5. Exportez en CSV pour Excel

### Gestion des Produits
1. Cliquez sur l'onglet "Produits"
2. Voyez tout le catalogue
3. Consultez stock et statut (actif/inactif)
4. Bouton "Ajouter" disponible (à implémenter)

## 🎨 Design & UX

### Couleurs Uber Style
- Fond : Blanc pur
- Texte : Noir
- Texte secondaire : Gris
- Bordures : Gris clair
- Boutons : Noir avec texte blanc

### Navigation
- Menu hamburger sur mobile
- Navigation horizontale sur desktop
- Boutons "Retour" pour revenir en arrière
- Footer sticky avec liens légaux

## 💡 Astuces

### Pour les tests
- Utilisez des données fictives pour tester les formulaires
- Testez différentes durées de simulation
- Vérifiez les calculs financiers
- Essayez l'admin panel

### Pour le développement
- Le code est dans `/home/z/my-project`
- APIs dans `/src/app/api`
- Pages dans `/src/app`
- Composants UI dans `/src/components/ui`
- Database dans `/prisma`

### Pour voir les logs
```bash
tail -f /home/z/my-project/dev.log
```

## 📊 Données de Démo

L'application contient **15 produits** de démonstration :

### Maison (7 produits)
- Réfrigérateurs : Nasco 300L, Samsung 450L, LG 250L
- TV : Hisense 43", Samsung 55", LG 40"
- Meubles : Canapé, Table à manger, Lit double

### Bureau (3 produits)
- Imprimante HP multifonction
- Ordinateur portable Lenovo
- Chaise de bureau ergonomique

### Pro (3 produits)
- Machine à café Bosch
- Climatiseur mobile Whirlpool
- Four micro-ondes Samsung

## 🔄 Réinitialiser l'Onboarding

Pour voir à nouveau l'écran d'onboarding :

1. Ouvrez les outils de développement du navigateur (F12)
2. Allez dans l'onglet Application / Storage
3. Trouvez "Local Storage"
4. Supprimez la clé `movible-onboarding`
5. Rafraîchissez la page

## 📝 Pages Légales

- **Politique de confidentialité** : http://localhost:3000/privacy
- **Conditions d'utilisation** : http://localhost:3000/terms
- **À propos** : http://localhost:3000/about

## 🎯 Fonctionnalités à Tester

### ✅ Fonctionnalités Implémentées
- Navigation fluide entre tous les écrans
- Filtres produits et recherche
- Calcul LOA en temps réel
- Formulaire avec validation
- Soumission de demande
- Admin panel sécurisé
- Export CSV
- Pages légales complètes

### ⚠️ À Compléter
- Upload images produits
- Notifications push
- Intégration Wave API réelle
- Signature électronique contrat
- Système de notifications clients

## 🔍 Debugging

### Si l'application ne se charge pas
1. Vérifiez que le dev server tourne : `bun run dev`
2. Vérifiez les logs : `tail -n 50 /home/z/my-project/dev.log`
3. Essayez de rafraîchir la page (Ctrl+F5)

### Si les produits ne s'affichent pas
1. Vérifiez la database : `ls -la /home/z/my-project/db/`
2. Re-seed si nécessaire : `bun prisma/seed.js`

### Si l'admin ne fonctionne pas
1. Vérifiez l'URL : `/admin`
2. Utilisez les identifiants corrects (admin/movible2025)
3. Vérifiez la console pour les erreurs

## 📚 Documentation Complète

Pour plus de détails :
- **Architecture** : `DOCUMENTATION.md`
- **Checklist Stores** : `APP_STORE_CHECKLIST.md`
- **Résumé** : `RESUME.md`

---

**Bon test !** 🚀

N'hésitez pas à explorer toutes les fonctionnalités et à donner votre feedback.
