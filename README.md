# Robotbot

Site vitrine qui regroupe les projets de Robotbot : chat éphémère, réseau social, jeux et navigateur.

Le site est entièrement statique : pas de framework, pas de build, pas de cookie, pas d’analyse d’audience et aucune requête vers un domaine tiers.

## Structure

```
.
├─ public/
│  ├─ index.html
│  ├─ 404.html
│  ├─ robots.txt
│  └─ assets/
│     ├─ css/style.css
│     ├─ js/main.js
│     ├─ fonts/
│     ├─ favicon.svg
│     └─ site.webmanifest
├─ render.yaml
├─ LICENSE
└─ README.md
```

## Lancer en local

Aucune installation n’est nécessaire. Depuis la racine du projet :

```bash
python -m http.server 8080 --directory public
```

Puis ouvrir <http://localhost:8080>.

## Déployer sur Render

### Avec le Blueprint (recommandé)

1. Pousser le projet sur GitHub ou GitLab.
2. Dans le dashboard Render : **New → Blueprint**.
3. Sélectionner le dépôt. Render lit `render.yaml` et crée le site statique.
4. Le site est publié sur une adresse `*.onrender.com`.

### Manuellement

1. Dans le dashboard Render : **New → Static Site**.
2. Connecter le dépôt.
3. Laisser la commande de build vide.
4. Indiquer `public` comme **Publish Directory**.
5. Déployer.

Render détecte automatiquement `public/404.html` et l’utilise comme page d’erreur personnalisée.

## Personnaliser

- **Liens des projets** : dans `public/index.html`, les liens externes sont regroupés dans la section `#projets`.
- **Dépôts open source** : quand les URLs GitHub sont disponibles, les ajouter dans la FAQ et dans les fiches projets. Aucun lien de dépôt n’est inventé pour l’instant.
- **Domaine** : ajouter le domaine dans **Settings → Custom Domains** sur Render, puis mettre à jour les balises Open Graph si nécessaire.
- **Image de partage** : ajouter une image `public/assets/og-image.png` (1200 × 630) et une balise `og:image` dans `public/index.html`.
- **Chiffres et statuts** : mettre à jour les compteurs de l’accueil, de l’index et de la section « À propos » en même temps que les projets.

## Choix techniques

- HTML sémantique, CSS et JavaScript natifs.
- Polices auto-hébergées (Instrument Sans et IBM Plex Mono), sous licence SIL OFL 1.1. Les licences sont dans `public/assets/fonts/`.
- Aucune dépendance npm, aucun script de build.
- Accessibilité : navigation au clavier, lien d’évitement, contrastes vérifiés, respect de `prefers-reduced-motion`.
- En-têtes de sécurité configurés via `render.yaml` et via une `Content-Security-Policy` dans les pages.

## Licence

Le code du site est publié sous licence MIT. Voir [LICENSE](LICENSE).
