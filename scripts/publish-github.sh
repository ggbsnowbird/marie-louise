#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$project_dir"
owner=ggbsnowbird
repository=marie-louise
full_name="$owner/$repository"

command -v gh >/dev/null || { echo 'GitHub CLI (gh) est requis.' >&2; exit 1; }
if ! gh auth switch --hostname github.com --user "$owner"; then
  echo 'Connectez le compte ggbsnowbird : gh auth login --hostname github.com --git-protocol https --web' >&2
  exit 1
fi
login="$(gh api user --jq .login)"
if [ "$login" != "$owner" ]; then
  echo "Compte actif inattendu : $login. Arrêt sans modification distante." >&2
  exit 1
fi
echo "Compte GitHub vérifié : $login"

if [ -n "$(git status --porcelain)" ]; then
  echo 'Des modifications locales ne sont pas commitées. Arrêt pour éviter une publication incomplète.' >&2
  exit 1
fi
npm test
npm run build
gh auth setup-git --hostname github.com

if gh repo view "$full_name" --json name >/dev/null 2>&1; then
  echo "Dépôt existant : $full_name"
else
  gh repo create "$full_name" --public --description 'Marie-Louise — villa de vacances aux Sables-d’Olonne'
fi

expected_remote="https://github.com/$full_name.git"
if git remote get-url origin >/dev/null 2>&1; then
  actual_remote="$(git remote get-url origin)"
  if [ "$actual_remote" != "$expected_remote" ] && [ "$actual_remote" != "git@github.com:$full_name.git" ]; then
    echo "Le remote origin ne correspond pas à $full_name. Arrêt." >&2
    exit 1
  fi
else
  git remote add origin "$expected_remote"
fi
git push -u origin main

if ! gh api "repos/$full_name/pages" --jq .html_url 2>/dev/null; then
  gh api --method POST "repos/$full_name/pages" -f build_type=workflow --jq .html_url
fi
gh workflow run pages.yml --repo "$full_name" --ref main
echo "Dépôt : https://github.com/$full_name"
echo "Déploiement : https://github.com/$full_name/actions"
echo "Adresse prévue après succès du déploiement : https://$owner.github.io/$repository/"
