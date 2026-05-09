# Mon Club Foot - App Mobile

Application mobile pour le club de football avec authentification et gestion des comptes.

## 🚀 Configuration Supabase (Base de données gratuite)

### 1. Créer un compte Supabase
- Va sur https://supabase.com/
- Clique "Start your project"
- Crée un compte gratuit

### 2. Créer un nouveau projet
- Donne un nom à ton projet (ex: "mon-club-foot")
- Choisis une région proche de toi
- Définit un mot de passe pour la base de données
- Clique "Create new project"

### 3. Récupérer les clés API
Une fois le projet créé (ça prend 2-3 minutes):
- Va dans "Settings" → "API"
- Copie l'URL du projet et la clé anon public
- Ces clés ressemblent à ça:
  ```
  Project URL: https://abcdefghijklmnop.supabase.co
  anon public: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  ```

### 4. Configurer l'app
- Ouvre le fichier `.env` à la racine du projet
- Remplace les valeurs par tes vraies clés:
  ```
  EXPO_PUBLIC_SUPABASE_URL=https://ton-projet-ref.supabase.co
  EXPO_PUBLIC_SUPABASE_ANON_KEY=ta-cle-anon
  ```

### 5. Activer l'authentification par email
- Dans Supabase, va dans "Authentication" → "Settings"
- Active "Enable email confirmations" si tu veux que les utilisateurs confirment leur email
- Pour le développement, tu peux le désactiver

## 📱 Utilisation

### Installation des dépendances
```bash
npm install
```

### Lancer l'app
```bash
npm start
```

### Comptes de test
- **Email**: admin@example.com
- **Mot de passe**: 1234
- **Mot de passe club**: club2024

## 🗄️ Où sont stockés les comptes ?

Les comptes sont stockés dans **Supabase** (base de données PostgreSQL gratuite):
- **Authentification**: Table `auth.users` (gérée automatiquement par Supabase)
- **Données utilisateurs**: Tu peux ajouter des tables personnalisées dans Supabase
- **Accès**: Via le dashboard Supabase https://supabase.com/dashboard

## 🎨 Personnalisation

### Logo du club
- Dépose ton image dans `assets/images/logo.png`
- Format recommandé: PNG avec fond transparent, 120x120px

### Couleurs
- Rouge principal: `#DC2626`
- Blanc: `#FFFFFF`
- Tu peux modifier les couleurs dans les fichiers `.tsx`

### Mot de passe du club
- Modifie `CLUB_PASSWORD` dans `app/index.tsx`
- Actuellement: `'club2024'`

## 🔧 Développement

- **Framework**: React Native + Expo
- **Routing**: Expo Router (file-based)
- **Base de données**: Supabase (PostgreSQL)
- **Authentification**: Supabase Auth

## 📋 Fonctionnalités actuelles

- ✅ Page de connexion avec logo
- ✅ Création de compte avec vérification mot de passe club
- ✅ Stockage des comptes dans Supabase
- ✅ Page d'accueil "Hello world"
- ✅ Déconnexion
- ✅ Design rouge/blanc du club

## 🚀 Prochaines étapes possibles

- Ajouter un profil utilisateur
- Gérer les équipes/joueurs
- Calendrier des matchs
- Statistiques
- Notifications push
