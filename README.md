# Paragliding Scout

Assistant personnel météo parapente pour la France, avec trois modes : vol sur site, marche et vol, cross. Successeur d’AéroFrance.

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

L'interface, les critères, les résultats météo et la méthode sont disponibles en français, anglais et espagnol. Sélectionner la voile aux couleurs de la langue dans l'en-tête (ou `?lang=fr`, `?lang=en`, `?lang=es`) ; la langue est mémorisée dans le navigateur. Un changement de langue recharge la page ; les favoris restent disponibles. Les dénominations locales et les textes officiels FFVL restent dans la langue source. Le catalogue reste limité à la France.

Les pictogrammes de parapente sont sélectionnables à la souris ou au clavier ; leur couleur représente le statut de présélection. Une sélection affiche le détail du décollage et met son marqueur en évidence.

## Vercel

Site statique : framework « Other », racine du dépôt, répertoire de sortie `dist`, sans installation ni compilation. Aucune clé d'API à renseigner pour le fonctionnement actuel en usage personnel.
