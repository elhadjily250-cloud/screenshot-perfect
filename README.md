# MON ANIME

Catalogue d’animes réalisé pour l’atelier React : recherche, filtres par genre et format, tri, fiches, favoris et aperçu vidéo.

## Installation et lancement dans VS Code

Prérequis : Node.js 22+ ou Bun. Ouvrir le dépôt dans VS Code, puis :

```sh
npm install
npm run dev
```

Ouvrir l’adresse affichée dans le terminal. `npm test` exécute les tests et `npm run build` prépare la production. Le projet utilise React 19, TypeScript, TanStack Start, TanStack Query, Tailwind CSS et Radix UI.

## Écrans et composants

- `/` : catalogue, recherche, genre, format et tri ; les filtres sont dans l’URL.
- `/anime/113415` : exemple de fiche avec synopsis et bande-annonce.
- `/favoris` : sélection et compteur. Les favoris sont conservés pendant la session de navigation, pas après un rechargement ; aucun compte ni synchronisation n’est prévu.
- `src/components/anime` : carte, liste, aperçu vidéo, navigation et contexte des favoris.
- `src/lib/anime.ts` : requête publique, filtrage, tri et validation des bandes-annonces.

## Sources des données et médias

Les métadonnées et identifiants des bandes-annonces proviennent de l’API GraphQL publique [AniList](https://anilist.gitbook.io/anilist-apiv2-docs/). Le fichier `src/data/anime.json` contient un instantané de 18 titres, avec des synopsis français de présentation. Les affiches et l’image Jujutsu Kaisen ont été récupérées depuis le CDN AniList puis enregistrées via les pointeurs de médias Lovable. Les visuels restent la propriété de leurs ayants droit ; ce prototype pédagogique ne revendique aucun droit de redistribution commerciale.

Les bandes-annonces utilisent YouTube en mode sans cookies. Aucun épisode, flux de streaming ou lecteur non autorisé n’est relié. AniList référence les vidéos mais n’héberge pas la diffusion. Une vidéo peut être bloquée ou supprimée par son éditeur : la fenêtre propose un lien YouTube et signale les vidéos non référencées.

## Mode local / hors ligne

Ouvrir `/?offline=true` pour utiliser directement le JSON, sans requête AniList. Si AniList ne répond pas, le catalogue bascule automatiquement sur ce fichier et affiche un bouton « Réessayer ». La navigation, la recherche et les favoris restent utilisables avec les données locales.

Les affiches hébergées, les polices et les vidéos nécessitent Internet ou un cache déjà disponible. Sans réseau, les images non chargées sont remplacées par `public/images/placeholder.svg`. Le mode local ne garantit pas l’ouverture du site déployé sans réseau : lancer le projet localement, avec les dépendances installées, pour travailler sans connexion. Aucune vidéo n’est téléchargée.

## Courte démonstration

1. Découvrir Jujutsu Kaisen, puis ouvrir sa bande-annonce et fermer avec Échap.
2. Rechercher « Naruto », puis effacer la recherche.
3. Filtrer par « Romance » et par « Films » ; changer le tri.
4. Ajouter un anime aux favoris : confirmation et compteur actualisé.
5. Ouvrir « Mes favoris », consulter une fiche, puis retirer l’anime.
6. Rechercher un titre inexistant pour voir « Aucun résultat » et effacer les filtres.
7. Ouvrir `/?offline=true` pour présenter le catalogue local.

## Expliquer un passage généré et une amélioration

`AnimeCard` reçoit un anime par ses props. Le clic sur le cœur remonte vers `toggle` du contexte commun ; la liste des identifiants détermine l’état du bouton et le compteur. Ce partage évite que la fiche et le catalogue affichent des favoris différents.

Une amélioration pédagogique est la séparation du filtrage dans une fonction pure `filterAnime`, testable indépendamment de l’interface. Elle normalise les accents, combine recherche/genre/format et trie une nouvelle liste sans modifier les données d’origine. Les tests couvrent aussi l’ajout/retrait de favoris et le refus des sources vidéo non YouTube.

## Livraison

Le code est dans le dépôt connecté au projet. Le connecter à GitHub dans Lovable pour fournir le dépôt demandé ; le scénario ci-dessus sert de guide pour une démo enregistrée. Une archive ZIP et une vidéo de démonstration ne sont pas générées automatiquement.
