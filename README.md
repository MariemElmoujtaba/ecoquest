# EcoQuest — La planète numérique

Nuit de l’Info 2026 · défi EROOM (Numérique Essentiel, hub Université d’Angers).

Un parcours de six pages avec ECO, une petite planète-ballon retenue par un « poids de page ». Chaque page pèse au moins un tiers de moins que la précédente, jusqu’à notre seuil.

## Éléments attendus

| Élément attendu | Réponse |
|---|---|
| Information visible sur tout le parcours : poids total de la session et poids de la page courante | Badge en bas à gauche de chaque page : poids de la page, total de la session, limite et ✓/✗ |
| Poids d’une page ≤ 2/3 de la précédente, ou ≤ au seuil | Vérifié en direct : `limite = max(précédente × 2/3, 8 Ko)` |
| Choix d’un seuil minimum | **8 Ko (8 192 octets)**, atteint dès la page 4 |
| Première page non « gonflée » | 23,8 Ko de contenu réel : illustration d’ECO, aperçu du parcours, une police allégée |

## Poids mesurés (fichiers non compressés)

| Page | Poids | Limite |
|---|---|---|
| 1 Accueil (HTML + police 9,9 Ko) | 23,8 Ko | référence |
| 2 Découvrir | 12,9 Ko | 15,9 Ko |
| 3 EROOM | 8,54 Ko | 8,62 Ko |
| 4 Quête | 7,96 Ko | 8,00 Ko |
| 5 Bilan | 7,84 Ko | 8,00 Ko |
| 6 Final | 7,38 Ko | 8,00 Ko |

La chaîne est aussi respectée avec gzip et brotli (`node build.js` vérifie les trois).

## Méthode de mesure (aucun chiffre inventé)

Le script `src/tracker.js` est intégré à chaque page. Il s’exécute après l’événement `load` et le chargement des polices.

- **Poids de la page :** somme des `encodedBodySize` de la page et de chaque fichier chargé (API Resource Timing). C’est la taille envoyée sur le réseau, compressée si le serveur compresse, sans les en-têtes HTTP. Elle ne dépend pas du cache, donc la règle reste comparable d’une visite à l’autre.
- **Octets transférés :** somme des `transferSize`, en-têtes compris. Cette valeur vaut 0 quand le cache sert le fichier. Elle est affichée séparément dans le bilan.
- **Si l’API est absente :** on utilise la taille du HTML, avec la mention « estimé ».
- **Session :** elle est gardée dans `sessionStorage` et repart de zéro sur la page d’accueil. Si le stockage est bloqué, seule la page courante est affichée, et le site le signale.

## Navigation

Le parcours avance dans un seul sens, car revenir à une page plus lourde contredit la règle par nature.
- Le bouton « Retour » du navigateur ressert la page depuis sa mémoire (bfcache), donc aucune nouvelle mesure n’est enregistrée.
- Une page plus lourde ouverte à la main est mesurée honnêtement, et le badge affiche alors ✗.
- « Recommencer » et la page d’accueil démarrent une nouvelle session.

## Sobriété

- Aucun framework ni dépendance. Une seule requête par page, plus une police sur l’accueil uniquement. Pas de requête de favicon (`<link rel="icon" href="data:,">`).
- Nunito 800 est réduite aux caractères utilisés, accents compris (10,2 Ko), puis remplacée par les polices système à partir de la page 2.
- ECO est un SVG en ligne d’environ 1 Ko, avec cinq humeurs. Les jauges et les confettis sont en CSS.

## Animations

Les animations n’utilisent que `transform` et `opacity`.

- **Animations continues (accueil, Découvrir) :** ECO flotte, le poids se balance et les formes dérivent. Un bouton « ⏸ Animations » dans l’en-tête les met en pause (WCAG 2.2.2), et ce choix est conservé sur les pages suivantes.
- **Autres animations :** elles se déclenchent à l’arrivée, au défilement ou au clic, ou se terminent en moins de 5 secondes.

- **Accueil :** ECO descend avec son poids, le poids de la page est décompté, puis les étapes et les cartes apparaissent en cascade au défilement.
- **Découvrir :** les sections apparaissent au défilement, avec un fondu lors de la minification du code.
- **EROOM :** l’escalier se construit marche par marche, et le mot EROOM se retourne.
- **Quête :** ECO s’élève avec un rebond à chaque habitude retirée, puis le poids tombe.
- **Bilan :** la jauge circulaire se remplit et les barres poussent l’une après l’autre.
- **Final :** le fil se coupe, le poids tombe et ECO s’envole, en moins de 3 secondes.
- **Partout :** transitions entre pages, badge qui décompte depuis le poids précédent, icône de poids qui rétrécit.
- **Mouvement réduit :** tout est désactivé avec `prefers-reduced-motion`, et le final affiche alors directement ECO libéré.

## Accessibilité

- `lang="fr"`, titres hiérarchisés, vrai tableau dans le bilan, libellés sur les curseurs, `aria-pressed` sur les boutons à bascule.
- Focus visible et contrasté. Texte de 14 px minimum. Contrastes vérifiés sur la palette.
- Le badge est lu une seule fois par les lecteurs d’écran (le décompte animé est masqué pour eux).

## Construire

```
npm i html-minifier-terser@7
node build.js   # src/ → docs/, affiche la vérification des poids
```
Le dossier `docs/` est publié tel quel par GitHub Pages (branche main, dossier /docs).
