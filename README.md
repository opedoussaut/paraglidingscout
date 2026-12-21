# Paragliding Scout

Assistant personnel météo parapente pour la France, l’Espagne et la Suisse, avec trois modes : vol sur site, marche et vol, cross. Successeur d’AéroFrance.

## Démarrer en local

Le site statique ne nécessite aucune compilation ni clé d’API pour l’usage personnel. Utiliser un serveur HTTP local (ne pas ouvrir directement le fichier HTML).

```bash
python -m http.server 8080 --directory dist
```

Ouvrir http://localhost:8080. Connexion Internet nécessaire pour les fonds de carte, le géocodage, les relevés et prévisions.

Tests : `node --test *.test.mjs`

## Sources et limites

- Catalogue de terrains FFVL (1 266 décollages au 21/12/2026), actualisable sur demande et balises publiques FFVL, Licence Ouverte 2.0.
- OpenStreetMap (ODbL) : carte interactive via Leaflet.
- Open-Meteo (CC BY 4.0, usage personnel) : modèles horaires, comparaison sur demande.
- IGN Géoplateforme : géocodage et isochrones/isodistances en voiture sur réseau BD TOPO. Temps hors trafic, approximation aux coordonnées du décollage, pas au parking. L’isodistance routière est limitée à 50 km par le service ; les calculs de grande durée peuvent être indisponibles. Le rayon à vol d’oiseau est indépendant du service routier.
- Les adresses favorites sont enregistrées dans le stockage local du navigateur ; l’adresse saisie est envoyée à l’IGN lors d’une recherche, les coordonnées lors d’un calcul routier. Aucun compte externe ni secret enregistré dans ce dépôt.
- Les outils de référence HREM / SpotAiR / ThermiXC sont liés, non intégrés via un flux dédié autorisé.
- Analyse par lots ; les seuils personnalisables ne sont pas des limites de sécurité. Ni autorisation de vol, ni validation d'espaces aériens, ni prévision garantie de thermiques, ni itinéraire pédestre réglementaire. Vérifier conditions sur place et sources officielles.

La branche `aerofrance-original` conserve le code original à l'identique. La configuration `.openai/hosting.json` correspond au Site ChatGPT.

## Langues et carte

L'interface, les critères, les résultats météo et la méthode sont disponibles en français, anglais et espagnol. Sélectionner la voile aux couleurs de la langue dans l'en-tête (ou `?lang=fr`, `?lang=en`, `?lang=es`) ; la langue est mémorisée dans le navigateur. Un changement de langue recharge la page ; les favoris restent disponibles. Les dénominations locales et les textes officiels FFVL restent dans la langue source. Le catalogue couvre la France, l’Espagne et la Suisse sans garantie d’exhaustivité.

Les pictogrammes de parapente sont sélectionnables à la souris ou au clavier ; leur couleur représente le statut de présélection. Une sélection affiche le détail du décollage et met son marqueur en évidence.

## Vercel

Site statique : framework « Other », racine du dépôt, répertoire de sortie `dist`, sans installation ni compilation. Aucune clé d'API à renseigner pour le fonctionnement actuel en usage personnel.

## Marche & vol

- Tous les terrains référencés restent visibles par défaut ; le filtre FFVL actif conventionné est facultatif et désactivé en marche et vol. Les statuts et restrictions restent à vérifier.
- Carte « Vols Rando en Parapente dans les Pyrénées », export KML fourni et republication autorisée le 21/12/2026 : 209 coordonnées distinctes, 211 accès conservés. Une paire de coordonnées peut représenter plusieurs approches. Le calque principal est seul utilisé, les couches thématiques répétant les données. Orientations, dénivelés, parkings et topos restent des déclarations de la source, non vérifiées. `scripts/import-hike-catalog.py` reproduit le catalogue à partir de l'export.
- Carte « Marche et Vol JL & Aventures », export autorisé : 403 repères de vol-rando candidats. Les points mixtes delta/ULM non qualifiés ne sont pas assimilés à du parapente.
- Carte « Parapente & delta en Auvergne » : 71 décollages candidats, 62 atterrissages, 29 balises et 23 webcams. Les calques sont classés par usage, les données restent externes non vérifiées. `scripts/import-extra-maps.py` reproduit le catalogue à partir des deux exports KMZ.
- Import KML/KMZ personnel facultatif : stockage local, candidats non vérifiés, ne republie aucun fichier.
- Neige et avalanche : liens vers Bivouak et bulletins officiels Météo-France, SLF et AEMET. Aucun risque régional ou local n'est calculé ; l'analyse météorologique de marche et vol ne produit pas de statut favorable lorsque le danger n'est pas évalué. Le bulletin officiel, le terrain et l'itinéraire entier doivent être examinés.


## Préparation détaillée d’un site

- La sélection d’un décollage active une vue centrée sur lui, avec les atterrissages référencés proches et les parkings dont les coordonnées sont disponibles. Les décollages alternatifs proches, les balises, les webcams et les thermiques sont des couches distinctes. Les liens GPS Google Maps et Waze utilisent des coordonnées de destination explicites. Un atterrissage n'est jamais assimilé à un parking.
- Parking source : coordonnées explicites dans les liens Google Maps ; les liens courts du catalogue peuvent être résolus au moment de la consultation par la fonction Vercel `/api/parking` (liste de codes autorisés, aucune URL arbitraire, aucun suivi vers un autre hôte, délai borné). Si le fournisseur ne renvoie pas une destination précise, le lien original reste disponible. Les parkings personnels de départ et d'atterrissage sont enregistrés uniquement dans le navigateur.
- Itinéraire pédestre indicatif calculé à la demande par la Géoplateforme IGN (si les deux points sont connus et le réseau retourne une géométrie cohérente). Pas de tracé inventé en cas de réponse indisponible. Le calcul ne constitue pas un topo ni une évaluation des risques de montagne ; vérifier les itinéraires et autorisations d'accès.
- Profil vertical : données Open-Meteo à niveaux de pression, altitudes géopotentielles horaires comparées à l'altitude du décollage. Les niveaux sous le relief peuvent être extrapolés. Vent de surface à 10 m, radiation, hauteur de couche limite et CAPE présentés séparément ; aucune estimation garantie de vitesse ascendante.
- Couche de hotspots thermiques : import local facultatif KML/KMZ de données que l'utilisateur est autorisé à employer ; pas de données historiques embarquées ni de prédiction de thermiques.
- Navigation Google Maps et Waze : liens standards, sans clé API ni abonnement supplémentaire.

## Catalogue multisource et thermiques (mise à jour 21/12/2026)

- OpenStreetMap : instantané séparé ODbL 1.0, © OpenStreetMap contributors, https://www.openstreetmap.org/copyright. Requêtes Overpass France, Espagne, Suisse avec `free_flying:site=takeoff/landing` ; les points explicitement incompatibles parapente sont exclus. Les autres points sans confirmation spécifique sont des candidats contributifs, non autorisés par défaut. Les coordonnées de surfaces sont des centres Overpass, à vérifier. `scripts/import-osm-catalog.py` reproduit le catalogue à partir des réponses JSON. Source OSM brute distincte de la FFVL et des cartes autorisées.
- Rapprochement à l’affichage, rôle et pays identiques, proximité ≤30 m ou ≤150 m avec nom compatible ; directions contradictoires non fusionnées. Identifiants et restrictions FFVL conservés, sources et itinéraires documentés conservés. Une proximité n’établit pas une association de terrains. Les rapprochements restent indicatifs et peuvent laisser des doublons.
- Pays des cartes personnelles estimés à partir de Natural Earth 1:10m Admin 0 (domaine public, https://www.naturalearthdata.com/), pas des limites de navigation précises. Massifs géographiques indicatifs (règles régionales grossières).
- Carte de vol Arbas fournie par Olivier, republication autorisée le 21/12/2026 : 15 zones de déclenchement, 2 zones d’appui et 1 zone de protection historique, 4 décollages et un atterrissage. Description originale attribuée au Club Profil : https://sites.google.com/site/clubprofil/sites-de-vols/carte-de-vol-arbas. Ce n’est ni une donnée de restriction actuelle ni une consigne de vol ; les parcours historiques ne sont pas publiés comme des routes. Association à l’atterrissage Arbas signalée par le club. Script d’extraction `scripts/import-arbas.py`.
- KK7 Paragliding Thermal Maps, M. von Känel, CC BY-NC-SA 4.0, application non commerciale : tuiles directes TMS à la demande uniquement, paramètre `src` = domaine, referrer normal, aucune mise en cache serveur ni prélecture en masse ; zoom natif 12. Saison et heure depuis le lever du soleil, fenêtres qui se recouvrent. Aucune prévision réelle d’ascendance, aucune probabilité valable quelles que soient les conditions, aucun routage de vol. Si passage à un usage commercial, accord distinct obligatoire. https://thermal.kk7.ch/#dev
- Paragliding Community : lien d’étude externe (pas d’import de données ni d’intégration de navigation). Import de KML/KMZ personnel : points et surfaces non classés, stockage navigateur uniquement ; pas de conversion arbitraire de polygones de protection en thermiques.
