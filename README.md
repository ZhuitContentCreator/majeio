# Majéio — Portfolio & Site vitrine

Site portfolio de Majéio. Vite + React + TypeScript. Déployé sur Vercel.

## Déploiement rapide (5 min)

### 1. Push sur GitHub
```bash
git init
git add .
git commit -m "Initial commit — Majéio portfolio"
git remote add origin https://github.com/TON-USER/majeio.git
git push -u origin main
```

### 2. Connecter Vercel
1. Va sur [vercel.com](https://vercel.com) → Sign up avec GitHub
2. Clique "Add New Project"
3. Sélectionne le repo `majeio`
4. Framework Preset : **Vite** (auto-détecté)
5. Clique "Deploy"
6. Ton site est live sur `majeio.vercel.app`

### 3. Domaine custom (plus tard)
1. Dans Vercel → Settings → Domains
2. Ajoute `majeio.fr` (ou `.com`)
3. Configure les DNS chez ton registrar (2 records A + CNAME)

## Commandes dev

```bash
npm install        # installer les dépendances
npm run dev        # serveur local http://localhost:5173
npm run build      # build production
npm run preview    # preview du build
```

## Formulaire de contact

Actuellement : **mailto:** (ouvre le client email avec message pré-rempli).

Pour passer à n8n ou Brevo, modifie `src/submitForm.ts` — le fichier contient les instructions de migration commentées.

## Structure

```
src/
  App.tsx          # Composants + page complète
  submitForm.ts    # Logique de soumission (mailto → n8n/Brevo)
  assets/          # Images miniatures des previews
  main.tsx         # Point d'entrée React
```
