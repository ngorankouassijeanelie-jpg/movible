# 📁 Structure du Projet MOVIBLE

## Organisation des Dossiers

```
/home/z/my-project/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # Page principale (SPA complète)
│   │   ├── layout.tsx                # Layout racine avec metadata
│   │   ├── globals.css               # Styles globaux + design system
│   │   │
│   │   ├── about/                    # Page À propos
│   │   │   └── page.tsx
│   │   │
│   │   ├── privacy/                  # Politique de confidentialité
│   │   │   └── page.tsx
│   │   │
│   │   ├── terms/                    # Conditions d'utilisation
│   │   │   └── page.tsx
│   │   │
│   │   ├── admin/                    # Panel administration
│   │   │   └── page.tsx
│   │   │
│   │   └── api/                     # API Routes
│   │       ├── products/
│   │       │   ├── route.ts         # GET liste produits
│   │       │   └── [id]/
│   │       │       └── route.ts     # GET détail produit
│   │       │
│   │       ├── simulation/
│   │       │   └── route.ts         # POST calcul LOA
│   │       │
│   │       ├── requests/
│   │       │   └── route.ts         # POST demande client
│   │       │
│   │       └── admin/
│   │           └── requests/
│   │               └── route.ts     # GET demandes (admin)
│   │
│   ├── components/                   # Composants React
│   │   └── ui/                      # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── select.tsx
│   │       ├── textarea.tsx
│   │       ├── tabs.tsx
│   │       ├── table.tsx
│   │       └── ... (autres composants)
│   │
│   ├── hooks/                        # React Hooks
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   │
│   └── lib/                         # Utilitaires
│       ├── db.ts                     # Prisma client
│       └── utils.ts                 # Fonctions utilitaires
│
├── prisma/                           # Database
│   ├── schema.prisma                 # Schema base de données
│   ├── seed.ts                      # Seed TypeScript (backup)
│   └── seed.js                      # Seed JavaScript (actif)
│
├── db/                               # Database SQLite
│   └── custom.db                     # Base de données locale
│
├── public/                           # Assets statiques
│   ├── robots.txt
│   ├── logo.svg
│   └── products/                     # Images produits (à ajouter)
│
├── skills/                           # Z.ai Skills ( système)
│   ├── LLM/
│   ├── image-generation/
│   ├── TTS/
│   └── ... (autres skills)
│
├── docs/                             # Documentation (optionnel)
│   ├── DOCUMENTATION.md              # Architecture complète
│   ├── APP_STORE_CHECKLIST.md        # Checklist stores
│   ├── RESUME.md                    # Résumé projet
│   └── QUICK_START.md               # Guide démarrage
│
├── dev.log                           # Logs serveur développement
├── package.json                      # Dépendances et scripts
├── tsconfig.json                     # Configuration TypeScript
├── tailwind.config.ts                # Configuration Tailwind CSS 4
├── next.config.ts                    # Configuration Next.js
├── components.json                   # Configuration shadcn/ui
├── Caddyfile                         # Configuration Gateway
├── bun.lock                          # Lockfile Bun
├── .env                              # Variables d'environnement
└── .env.example                      # Template .env
```

## Fichiers Principaux

### Page Principale
**`src/app/page.tsx`**
- Single Page Application complète
- Écrans : splash, onboarding, home, catalogue, produit, simulation, formulaire, confirmation
- Gestion d'état React
- Intégration APIs
- 900+ lignes

### Layout
**`src/app/layout.tsx`**
- Metadata SEO
- Configuration viewport
- Font Inter
- Toaster pour notifications

### Design System
**`src/app/globals.css`**
- Palette Uber stricte
- CSS variables
- Tailwind CSS 4

### APIs
**`src/app/api/products/route.ts`**
- GET avec filtres (category, brand, color, condition)

**`src/app/api/products/[id]/route.ts`**
- GET détail produit par ID

**`src/app/api/simulation/route.ts`**
- POST calcul LOA
- Formule financière
- Enregistrement simulation

**`src/app/api/requests/route.ts`**
- POST demande client
- Validation
- Création CustomerRequest

**`src/app/api/admin/requests/route.ts`**
- GET demandes (admin)
- Filtre par statut
- Include simulation et product

### Database
**`prisma/schema.prisma`**
- 6 modèles : Product, Simulation, CustomerRequest, Contract, Payment, ActivityLog
- Relations correctes
- Comments explicites

**`prisma/seed.js`**
- 15 produits démo
- Catégories : Maison, Bureau, Pro
- Marques : Samsung, LG, Nasco, Hisense, Bosch, Whirlpool, HP, Lenovo

### Admin Panel
**`src/app/admin/page.tsx`**
- Authentification simple (demo)
- Dashboard avec stats
- Gestion demandes
- Gestion produits
- Export CSV

### Pages Légales
**`src/app/privacy/page.tsx`**
- Politique complète
- Sections : données, utilisation, protection, droits, contact

**`src/app/terms/page.tsx`**
- Conditions détaillées
- Avant/après signature
- Résiliation et reprise

**`src/app/about/page.tsx`**
- Mission, vision, valeurs
- Pourquoi MOVIBLE
- Services
- Contact

## Scripts NPM

```json
{
  "dev": "next dev -p 3000",           // Serveur développement
  "build": "next build",                // Build production
  "start": "bun .next/standalone/",    // Démarrer production
  "lint": "next lint",                 // Vérification code
  "db:push": "prisma db push",        // Push schema DB
  "db:generate": "prisma generate",    // Générateur Prisma
  "db:seed": "node prisma/seed.js"    // Seed données
}
```

## Routes de l'Application

### Public
- `/` - Page principale (SPA)
- `/privacy` - Politique de confidentialité
- `/terms` - Conditions d'utilisation
- `/about` - À propos

### Admin
- `/admin` - Panel administration (protégé)

### API
- `GET /api/products` - Liste produits
- `GET /api/products/[id]` - Détail produit
- `POST /api/simulation` - Calcul LOA
- `POST /api/requests` - Soumission demande
- `GET /api/admin/requests` - Admin demandes

## État de l'Application

### ✅ Terminé
- Architecture complète
- Base de données schema
- Seed data (15 produits)
- APIs backend
- Frontend SPA complet
- Design system Uber
- Pages légales
- Admin panel
- Documentation

### ⚠️ À Implémenter (Post-MVP)
- Upload images produits
- Intégration Wave API réelle
- Signature électronique
- Notifications push
- Système de paiement réel
- Dashboard client (après login)
- Historique commandes
- Système de tickets support

### 📊 Statistiques
- **Lignes de code** : ~3000
- **Composants** : ~10 (page components) + 30+ (shadcn/ui)
- **APIs** : 5 routes
- **Pages** : 5 (main) + 3 (legal) + 1 (admin) = 9
- **Modèles DB** : 6
- **Produits démo** : 15

## Technologies

### Frontend Stack
- Next.js 15.3.5
- React 19
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui (Radix UI)
- Lucide Icons
- Inter Font

### Backend Stack
- Next.js API Routes
- Prisma ORM 6.11.1
- SQLite (dev) / PostgreSQL (prod)

### Développement
- Bun 1.3.6 (runtime)
- ESLint
- Prettier
- Git

## Configuration

### Variables d'Environnement (.env)
```env
DATABASE_URL="file:../db/custom.db"
```

### Next.js Config
- App Router activé
- TypeScript strict
- Images optimisées
- i18n prêt (next-intl installé)

### Tailwind Config
- Inter font
- Design tokens personnalisés
- Animations activées

## Workflow de Développement

### 1. Démarrer le projet
```bash
cd /home/z/my-project
bun run dev
```

### 2. Modifier le code
- Pages : `src/app/`
- APIs : `src/app/api/`
- Composants : `src/components/`
- Styles : `src/app/globals.css`

### 3. Modifier la base de données
1. Éditer `prisma/schema.prisma`
2. Run `bun run db:push`
3. Run `bun prisma/seed.js` si besoin

### 4. Vérifier le code
```bash
bun run lint
```

### 5. Voir les logs
```bash
tail -f dev.log
```

## Notes Importantes

### Design System
- Palette strictement Uber (blanc/noir/gris)
- Inter font pour tout le texte
- Espaces généreux
- Mobile-first

### Sécurité
- Admin protégé par authentification simple (demo)
- HTTPS en production
- Validation des entrées
- Pas de SQL injection (Prisma)

### Performance
- Next.js App Router (SSR/SSG)
- Images optimisées
- CSS inlined
- Code splitting automatique

### Accessibilité
- HTML sémantique
- ARIA labels
- Navigation clavier
- Contraste WCAG AA

## Prochains Développements

1. **Tests** : E2E avec Playwright
2. **Monitoring** : Sentry pour erreurs
3. **Analytics** : Google Analytics ou Mixpanel
4. **CI/CD** : GitHub Actions ou Vercel
5. **Production** : Migrer vers PostgreSQL
6. **Assets** : Créer images produits réelles
7. **Wave** : Intégrer API officielle
8. **Mobile** : React Native ou Flutter

---

**Dernière mise à jour** : Janvier 2025
**Version** : 1.0.0 MVP
**Statut** : ✅ Production-ready (après assets légaux et opérations)
