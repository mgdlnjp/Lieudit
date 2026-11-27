# Lieudit

200 villes de France qui n'existent pas, en cartes postales.

- **Recevoir une autre carte** : tirage sans répétition parmi les 200 noms (`villes.js`).
- **Écrire sur la carte** : message, signature et adresse du destinataire, écrits directement sur la carte.
- **Envoyer la carte** : partage un lien (`#37&m=…&a1=…`) qui ouvre la carte personnalisée chez le destinataire. Rien n'est stocké sur un serveur, tout passe dans le lien.
- **Retourner la carte** (clic sur la carte ou bouton) : le recto montre l'un des 20 décors de `decors.js` (4 par paysage : mer, montagne, vigne, forêt, plaine). Le décor est tiré au sort dans le paysage de la région de la ville, et reste le même pour une carte donnée.
- **Le présentoir** : la liste complète, avec recherche.

Chaque nom a été comparé à la liste officielle des communes (geo.api.gouv.fr, communes actuelles, déléguées et associées) : aucun n'existe, et aucun n'est à une lettre d'une vraie commune.

## Lancer en local

```sh
python3 -m http.server 4321
# puis http://localhost:4321
```

## Publicités

Deux emplacements sont prévus dans `index.html` (`<div class="ad-slot" data-ad-slot="haut">` et `"bas"`), au format 728 × 90 sur ordinateur et 320 × 100 sur mobile.

Pour Google AdSense :
1. Ajoute le script AdSense dans le `<head>`.
2. Remplace chaque `<span class="ad-placeholder">…</span>` par le bloc `<ins class="adsbygoogle" …>` fourni par AdSense.
3. Ajoute un fichier `ads.txt` à la racine avec la ligne donnée par AdSense.

## Stack

HTML, CSS et JS statiques, sans build. Hébergé sur GitHub Pages.
