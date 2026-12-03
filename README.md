# Suivi de vie

Application personnelle de suivi de vie, pensée pour le téléphone (gestes iOS, cartes arrondies empilées « Cartes », mode clair) :

- **Aujourd'hui** : tâches du jour, en retard et en cours, séance de sport du jour, compteur « N sur M terminées », puis « À ne pas oublier », idées épinglées, « Plus tard », « Sans date ».
- **Sport** : programme 10 km sur 16 semaines (renfo lundi, jeudi et dimanche avec échauffement mobilité et un exercice explosif, jujitsu le mercredi, footing facile le mardi, course de qualité le samedi), séance du jour avec variante salle ou maison, temps et distance de chaque course, allures recalées par les tests (S1, S8, S16), semaines allégées S4, S8, S12, S15. Sans programme lancé, l'ancienne semaine type modifiable reste disponible.
- **Vie** : roue de la vie à quatre piliers (vie personnelle et bien-être, relations et entourage, vie professionnelle et matérielle, épanouissement et cadre de vie). Chaque pilier est la moyenne de ses facteurs (santé, développement personnel, famille, vie amoureuse, vie sociale, carrière, finances, loisirs, environnement), notés de 0 à 100 % ; le score global est la moyenne des quatre piliers. Tout en bas, le bloc **Compte** :
  - suivi des gains et des pertes de décembre 2026 à novembre 2027, mois par mois ;
  - colonnes Date, Nom, Gain, Perte et une coche « Débité » (passé sur le compte) ;
  - solde cumulé depuis décembre 2026 en tête, avec le montant « à venir » (opérations pas encore cochées « Débité »), puis les totaux du mois ;
  - saisie rapide : bouton « Nouvelle opération » au-dessus du tableau, ou le « + » quand le compte est ouvert ; un choix Dépense / Rentrée et un seul montant ; « Copier en <mois suivant> » pour les opérations qui reviennent chaque mois ;
  - coche « Habituelle » pour les dépenses et rentrées qui reviennent (abonnements, loyer, salaire) : l'opération est recréée chaque mois jusqu'en novembre 2027 ; modifier le montant met à jour les mois suivants pas encore débités ;
  - un code à 6 chiffres est demandé à l'ouverture, ou l'empreinte si tu l'actives (Chrome sur Android, sur l'adresse GitHub Pages) ;
  - le bloc se reverrouille quand on change d'onglet ou qu'on quitte l'app, ou seulement après 5 minutes d'absence si tu actives « Rester ouvert 5 min ».

  Ce code sert de simple rideau. Les opérations restent lisibles en clair dans le stockage du navigateur, dans la synchronisation et dans les sauvegardes exportées. Un code oublié se remplace sans perdre les opérations.
- **Idées** : carnet d'idées avec recherche et épinglage.

Tout tient dans un seul fichier, `index.html`, sans dépendance ni étape de build.

## Lancer l'app

- **En local** : ouvrir `index.html` dans un navigateur.
- **En ligne avec GitHub Pages** : *Settings → Pages → Build and deployment → Source : Deploy from a branch*, puis choisir la branche `main` et le dossier `/ (root)`. L'app est alors servie à `https://<utilisateur>.github.io/<dépôt>/`.

## Installer sur le téléphone

Une fois GitHub Pages activé, ouvre l'adresse dans Chrome sur Android, puis menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »). L'app s'ouvre alors en plein écran, sans barre d'adresse, et fonctionne hors ligne grâce au service worker (`sw.js`).

### Saisir depuis l'extérieur de l'app

- **Appui long sur l'icône** : « Nouvelle tâche » (échéance aujourd'hui) ou « Nouvelle idée ».
- **Partager vers Suivi de vie** depuis n'importe quelle app (texte, lien) : l'ajout rapide s'ouvre sur « Idée », prérempli ; tu peux basculer sur « Tâche ».

Ces deux entrées viennent du manifeste. Android les ajoute quand Chrome met à jour l'app installée, en général sous un jour. Ne réinstalle pas l'app pour les obtenir sans exporter d'abord : désinstaller efface les données.

## Où sont les données

En dehors de claude.ai, les données sont enregistrées **dans le navigateur de l'appareil** (`localStorage`, clé `suivi-de-vie-v1`). Conséquences :

- elles ne se synchronisent pas entre appareils ; l'icône de téléphone en haut à droite le rappelle ;
- vider les données du site dans le navigateur les efface. L'app demande au navigateur de les protéger (`navigator.storage.persist()`), sans garantie.

L'app de référence est la version installée depuis GitHub Pages. La version publiée sur claude.ai est une démo figée, qui n'est plus mise à jour : ses données sont séparées et ne rejoignent jamais celles du téléphone. Son code de synchronisation reste dans `index.html`, inactif ailleurs.

### Sauvegarder et restaurer

Touche l'icône en haut à droite pour ouvrir **Tes données** :

- **Exporter une sauvegarde** crée un fichier `suivi-de-vie-AAAA-MM-JJ.json`. Sur Android, la feuille de partage s'ouvre : envoie-le dans Drive ou par mail. Ailleurs, il est téléchargé.
- **Restaurer une sauvegarde…** remplace les données par celles du fichier. Le toast propose « Annuler » pendant 5 secondes.

Quand la dernière sauvegarde date de plus d'une semaine, une ligne « Dernière sauvegarde il y a N jours · Sauvegarder » apparaît dans le feuillet d'Aujourd'hui.

### Point de la semaine

Le dimanche, si la roue n'a pas été notée depuis lundi, le feuillet affiche « Point de la semaine sur ta roue · Évaluer ». Le parcours repasse les quatre piliers avec les valeurs actuelles ; « Rien n'a changé » confirme tout en un appui. Un dimanche manqué n'est pas reporté. La roue ne garde pas d'historique : chaque note remplace la précédente.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | L'application complète : HTML, CSS et JavaScript |
| `manifest.webmanifest`, `sw.js`, `icons/` | Ce qui rend l'app installable et utilisable hors ligne |
| `DESIGN.md` | Monde visuel « Cartes » : couleurs, typographie, cartes empilées par bloc |
| `design-system/suivi-de-vie/MASTER.md` | Composants, gestes, textes et règles de saisie |
| `fonts/` | Outfit (police variable), hébergée avec l'app (licence SIL OFL, `fonts/OFL.txt`) |
| `icons/icon.svg` | Source de l'icône (deux cartes empilées sur fond citron), rendue en PNG 180, 192 et 512 |
| `design-system/suivi-de-vie/system.css` | Copie de référence de la feuille de style à jetons (la version en service est dans `index.html`) |

## Modifier l'app

Avant tout changement visuel, lire `DESIGN.md` puis `design-system/suivi-de-vie/MASTER.md`. Les composants n'utilisent que des jetons sémantiques (`--text-secondary`, `--tint`, `--sp-4`…), jamais de valeur brute.

Si tu modifies les jetons dans `index.html`, reporte la modification dans `system.css` : les deux doivent rester identiques.

## Accessibilité

- Contraste du texte d'au moins 4,5:1.
- Cibles tactiles de 44 px ou plus.
- Respect des réglages « réduire les animations », « réduire la transparence » et « augmenter le contraste ».
- Toutes les actions sont accessibles sans geste de balayage.
