# Suivi de vie

Application personnelle de suivi de vie, pensée pour le téléphone (style iOS, mode clair) :

- **Aujourd'hui** : tâches du jour, en retard et en cours, séance de sport du jour, compteur « N sur M terminées », puis « À ne pas oublier », idées épinglées, « Plus tard », « Sans date ».
- **Sport** : programme sur 7 jours, séance du jour, suivi de la semaine et série de semaines complètes.
- **Vie** : roue de la vie à quatre piliers (vie personnelle et bien-être, relations et entourage, vie professionnelle et matérielle, épanouissement et cadre de vie). Chaque pilier est la moyenne de ses facteurs (santé, développement personnel, famille, vie amoureuse, vie sociale, carrière, finances, loisirs, environnement), notés de 0 à 100 % ; le score global est la moyenne des quatre piliers.
- **Idées** : carnet d'idées avec recherche et épinglage.

Tout tient dans un seul fichier, `index.html`, sans dépendance ni étape de build.

## Lancer l'app

- **En local** : ouvrir `index.html` dans un navigateur.
- **En ligne avec GitHub Pages** : *Settings → Pages → Build and deployment → Source : Deploy from a branch*, puis choisir la branche `main` et le dossier `/ (root)`. L'app est alors servie à `https://<utilisateur>.github.io/<dépôt>/`.

## Installer sur le téléphone

Une fois GitHub Pages activé, ouvre l'adresse dans Chrome sur Android, puis menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »). L'app s'ouvre alors en plein écran, sans barre d'adresse, et fonctionne hors ligne grâce au service worker (`sw.js`).

## Où sont les données

En dehors de claude.ai, les données sont enregistrées **dans le navigateur de l'appareil** (`localStorage`, clé `suivi-de-vie-v1`). Conséquences :

- elles ne se synchronisent pas entre appareils ; l'icône de téléphone en haut à droite le rappelle ;
- vider les données du site dans le navigateur les efface. L'app demande au navigateur de les protéger (`navigator.storage.persist()`), sans garantie.

### Sauvegarder et restaurer

Touche l'icône en haut à droite pour ouvrir **Tes données** :

- **Exporter une sauvegarde** crée un fichier `suivi-de-vie-AAAA-MM-JJ.json`. Sur Android, la feuille de partage s'ouvre : envoie-le dans Drive ou par mail. Ailleurs, il est téléchargé.
- **Restaurer une sauvegarde…** remplace les données par celles du fichier. Le toast propose « Annuler » pendant 5 secondes.

Un point orange sur l'icône et un rappel apparaissent quand la dernière sauvegarde date de plus d'une semaine.

La version publiée sur claude.ai utilise en plus la base de données de l'artifact pour synchroniser. Ce code est conservé dans `index.html` mais reste inactif ailleurs.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | L'application complète : HTML, CSS et JavaScript |
| `manifest.webmanifest`, `sw.js`, `icons/` | Ce qui rend l'app installable et utilisable hors ligne |
| `design-system/suivi-de-vie/MASTER.md` | Spécification du système UI : jetons, contrastes mesurés, composants, règles |
| `design-system/suivi-de-vie/system.css` | Copie de référence de la feuille de style à jetons (la version en service est dans `index.html`) |

## Modifier l'app

Avant tout changement visuel, lire `design-system/suivi-de-vie/MASTER.md`. Les composants n'utilisent que des jetons sémantiques (`--text-secondary`, `--tint`, `--sp-4`…), jamais de valeur brute.

Si tu modifies les jetons dans `index.html`, reporte la modification dans `system.css` : les deux doivent rester identiques.

## Accessibilité

- Contraste du texte d'au moins 4,5:1.
- Cibles tactiles de 44 px ou plus.
- Respect des réglages « réduire les animations », « réduire la transparence » et « augmenter le contraste ».
- Toutes les actions sont accessibles sans geste de balayage.
