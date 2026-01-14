# MOVIBLE - Application Mobile

## Sitemap Comple

```
├── / (Accueil principal)
│   ├── Onboarding (première visite uniquement)
│   │   ├── Écran Splash (1-2 secondes)
│   │   └── Écran Explication
│   ├── Accueil
│   ├── Comment ça marche
│   ├── Catalogue
│   │   ├── Filtres (catégorie, marque, couleur, état)
│   │   └── Liste produits
│   ├── Fiche produit
│   ├── Simulation
│   ├── Formulaire client
│   ├── Confirmation
│   └── Footer (sticky)
│
├── /privacy (Politique de confidentialité)
├── /terms (Conditions d'utilisation)
└── /about (À propos)
│
└── /admin (Administration - protégé)
    ├── Connexion
    ├── Dashboard
    ├── Gestion demandes
    └── Gestion produits
```

## Description des Écrans

### 1. Écran Splash
- **Objectif** : Présentation immédiate de la marque
- **Contenu** : Logo "MOVIBLE" centré en noir sur fond blanc
- **Durée** : 1-2 secondes
- **UX** : Simple, immédiat, professionnel

### 2. Écran Onboarding (Explication)
- **Objectif** : Expliquer la valeur en 10 secondes
- **Contenu** :
  - Titre : "MOVIBLE vous permet d'accéder à des équipements essentiels en payant chaque mois via Wave."
  - Sous-titre : "Simulation gratuite — sans engagement."
  - Bouton : "Commencer"
  - Lien : "Passer"
- **UX** : Clair, concis, rassurant

### 3. Accueil
- **Objectif** : Présenter la proposition de valeur
- **Contenu** :
  - Hero : "Les équipements essentiels, payables chaque mois"
  - Sous-titre : Explication rapide
  - CTA principal : "Voir le catalogue"
  - CTA secondaire : "Comment ça marche"
  - Payment methods : Wave Mobile Money + Carte Wave
  - 3 features : Sans engagement, Paiement simple, Équipements de qualité
- **UX** : Écran principal, navigation claire

### 4. Comment ça marche
- **Objectif** : Expliquer le parcours utilisateur
- **Contenu** : 5 étapes numérotées
  1. Choisissez votre équipement
  2. Simulez votre mensualité
  3. Remplissez vos informations
  4. Validez et signez
  5. Payez chaque mois via Wave
- **UX** : Éducatif, rassurant

### 5. Catalogue
- **Objectif** : Permettre la recherche et le filtrage
- **Contenu** :
  - Barre de recherche
  - Filtres : Catégorie, Marque, Couleur, État
  - Grille de produits avec :
    - Image placeholder
    - Marque
    - Nom complet (Produit + Marque + Caractéristique + Couleur)
    - Badges : Condition, Couleur
    - Mensualité "à partir de..."
- **UX** : Facile à parcourir, filtres efficaces

### 6. Fiche Produit
- **Objectif** : Présenter toutes les informations du produit
- **Contenu** :
  - Image placeholder
  - Nom complet
  - Marque
  - Badges : Catégorie, Condition, Couleur
  - Prix du bien
  - Description
  - Information paiement Wave
  - CTA : "Simuler"
- **UX** : Complète, claire

### 7. Simulation
- **Objectif** : Calculer et afficher la mensualité
- **Contenu** :
  - Paramètres (gauche) :
    - Sélecteur durée : 12, 24, 36, 48 mois
    - Input acompte
    - Détail calcul (prix - acompte - résiduelle = capital financé)
  - Résultats (droite) :
    - Mensualité en grand
    - Durée, Acompte, Coût total, Taux annuel
    - Disclaimer obligatoire
  - CTA : "Continuer"
- **UX** : Transparent, éducatif

### 8. Formulaire Client
- **Objectif** : Collecter les informations nécessaires
- **Contenu** :
  - Informations personnelles : Prénom, Nom, Email, Téléphone (Wave)
  - Adresse : Adresse, Quartier
  - Identification : Type pièce, Numéro (optionnel)
  - Professionnel : Profession, Revenu mensuel (optionnel)
  - Paiement Wave : Wave Mobile Money ou Carte Wave
  - Conditions : Acceptation des CGU et politique de confidentialité
  - CTA : "Soumettre ma demande"
- **UX** : Simple, progressif, rassurant

### 9. Confirmation
- **Objectif** : Confirmer et expliquer les prochaines étapes
- **Contenu** :
  - Icône de succès
  - Message de confirmation
  - Prochaines étapes (4 étapes)
  - CTA : "Retour à l'accueil"
- **UX** : Rassurante, informative

## Design System

### Palette de Couleurs (Uber Style)
```css
--background: #FFFFFF      /* White - Fond principal */
--foreground: #000000      /* Black - Texte principal */
--card: #FFFFFF             /* White - Fond cartes */
--primary: #000000          /* Black - Boutons principaux */
--primary-foreground: #FFFFFF  /* White - Texte boutons */
--secondary: #F5F5F5       /* Light gray - Fond secondaire */
--muted: #F5F5F5            /* Light gray - Éléments désactivés */
--muted-foreground: #6B6B6B /* Gray - Texte secondaire */
--border: #E5E5E5           /* Light gray - Bordures */
```

### Typographie
- **Famille** : Inter (Google Fonts)
- **Titres** : SemiBold (600)
- **Texte** : Regular (400)
- **Boutons** : Medium (500)

### Espacement
- **Mobile** : padding 16px (1rem)
- **Tablet** : padding 24px (1.5rem)
- **Desktop** : padding 32px (2rem)

### Composants
- **Boutons** :
  - Primary : fond noir, texte blanc, h-14, px-8
  - Secondary : outline, fond transparent, border-border
- **Cards** : fond white, border-border, rounded-lg
- **Inputs** : border-border, focus ring-black

### Règles UX
- Beaucoup d'espace blanc
- Cartes simples
- 1 action principale par écran
- Pas d'animations inutiles
- Mobile-first absolu
- Sticky footer (mt-auto)

## Schéma de Base de Données

### Products
```typescript
{
  id: string
  name: string              // "Réfrigérateur Nasco – 300 L – Argent"
  brand: string             // Samsung, LG, Nasco, Hisense, Bosch, Whirlpool
  category: string          // Maison, Bureau, Pro
  condition: string         // Neuf, Reconditionné
  color: string             // Blanc, Noir, Gris, Argent, Anthracite
  price: number             // Prix en CFA francs
  imageUrl: string?
  description: string?
  stock: number
  active: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Simulation
```typescript
{
  id: string
  productId: string
  duration: number           // 12, 24, 36, 48 mois
  downPayment: number       // Acompte en CFA
  annualRate: number         // Taux annuel
  residualValue: number     // Valeur résiduelle calculée
  monthlyPayment: number     // Mensualité calculée
  financedCapital: number    // Capital financé
  status: string            // draft, submitted
  createdAt: Date
  updatedAt: Date
}
```

### CustomerRequest
```typescript
{
  id: string
  simulationId: string
  firstName: string
  lastName: string
  email: string?
  phone: string              // Wave phone number
  address: string
  city: string              // "Abidjan"
  neighborhood: string?
  idType: string?            // CNI, Passport, Carte consulaire
  idNumber: string?
  occupation: string?
  monthlyIncome: number?     // In CFA
  waveMethod: string         // "wave_mobile_money" or "wave_card"
  status: string            // pending, under_review, approved, rejected
  notes: string?
  createdAt: Date
  updatedAt: Date
}
```

### Contract
```typescript
{
  id: string
  requestId: string
  contractNumber: string
  startDate: Date
  endDate: Date
  monthlyPayment: number
  totalAmount: number
  status: string            // active, completed, terminated, repossessed
  nextPaymentDate: Date
  paidInstallments: number
  totalInstallments: number
  createdAt: Date
  updatedAt: Date
}
```

### Payment
```typescript
{
  id: string
  contractId: string
  amount: number
  paymentDate: Date?
  dueDate: Date
  method: string            // wave_mobile_money, wave_card
  reference: string?       // Wave transaction reference
  status: string            // pending, paid, late, failed
  createdAt: Date
  updatedAt: Date
}
```

## APIs

### GET /api/products
Récupère la liste des produits avec filtres optionnels
- Query params : category, brand, color, condition

### GET /api/products/[id]
Récupère les détails d'un produit

### POST /api/simulation
Crée une nouvelle simulation et calcule la mensualité
- Body : { productId, duration, downPayment }

### POST /api/requests
Soumet une demande client
- Body : { simulationId, firstName, lastName, email, phone, address, ... }

### GET /api/admin/requests
Récupère les demandes clients (admin uniquement)
- Query params : status

## Logique Financière

### Calcul Valeur Résiduelle
```
12 mois = 20%
24 mois = 15%
36 mois = 10%
48 mois = 5%
```

### Calcul Capital Financé
```
Capital financé = Prix − Acompte − Valeur résiduelle
```

### Calcul Taux Mensuel
```
Taux mensuel = Taux annuel / 12
```

### Calcul Mensualité
```
Mensualité = (Capital financé × taux mensuel) / (1 − (1 + taux mensuel)^(-durée))
```

## Règles d'Engagement Client

### Avant Signature
- Annulation libre
- Aucun paiement sans contrat signé

### Après Signature
- Résiliation possible sous conditions
- Restitution du bien obligatoire
- Frais de résiliation possibles

## Compliance App Store & Play Store

### Politique de Confidentialité ✓
- Collecte des données expliquée
- Utilisation des données détaillée
- Protection des données
- Droits des utilisateurs
- Contact pour les demandes

### Conditions d'Utilisation ✓
- Services MOVIBLE clairs
- Responsabilités
- Paiements
- Résiliation
- Litiges
- Loi applicable

### Transparence ✓
- Simulation gratuite
- Aucun paiement automatique
- Contrat explicite
- Valeur résiduelle visible

### Support ✓
- Email contact
- Formulaire de contact
- Réponse sous 24-48h

### Permissions Minimales
- Aucune permission sensible requise pour l'application web

### Métadonnées
- Title optimisé
- Description claire
- Keywords pertinents
- Open Graph tags
- Twitter Card tags

### Sécurité
- HTTPS
- Protection des données
- Authentification admin
- Validation des entrées

### Accessibilité
- HTML sémantique
- Labels ARIA
- Navigation clavier
- Contraste suffisant

## Technologies

- **Framework** : Next.js 15 (App Router)
- **Language** : TypeScript 5
- **Styling** : Tailwind CSS 4
- **UI Components** : shadcn/ui
- **Database** : Prisma ORM + SQLite
- **Fonts** : Inter (Google Fonts)

## Déploiement

### Développement
```bash
bun run dev
```

### Build
```bash
bun run build
```

### Lint
```bash
bun run lint
```

### Database
```bash
bun run db:push    # Push schema
bun prisma/seed.js # Seed data
```
