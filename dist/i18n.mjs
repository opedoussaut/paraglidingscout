// UI messages only. The original source catalogue and regulatory notices remain verbatim.
const messages = {
  "Arbas : zone de protection historique. Consulte les consignes actuelles du club, les arrêtés et les sources officielles.": ["Arbas: historical protection area. Check current club guidance, regulations and official sources.","Arbas: zona de protección histórica. Consulta las instrucciones actuales del club, las normas y las fuentes oficiales."],
  "Thermiques locaux": ["Local thermals", "Térmicas locales"],
  "Thermiques KK7": ["KK7 thermals", "Térmicas KK7"],
  "Pays": ["Country", "País"],
  "Tous les pays": ["All countries", "Todos los países"],
  "Massif (indicatif)": ["Mountain area (approx.)", "Macizo (aprox.)"],
  "Tous les massifs": ["All mountain areas", "Todos los macizos"],
  "Activité documentée": ["Documented activity", "Actividad documentada"],
  "Toutes les références": ["All references", "Todas las referencias"],
  "Accès marche documenté": ["Documented hiking access", "Acceso a pie documentado"],
  "Vol sur site référencé": ["Listed site flying", "Vuelo en sitio referenciado"],
  "Source": ["Source", "Fuente"],
  "Toutes les sources": ["All sources", "Todas las fuentes"],
  "Toutes les zones": ["All areas", "Todas las zonas"],
  "France": ["France", "Francia"],
  "Espagne": ["Spain", "España"],
  "Suisse": ["Switzerland", "Suiza"],
  "Autres / pays non déterminé": ["Other / country not identified", "Otros / país no identificado"],
  "Pyrénées": ["Pyrenees", "Pirineos"],
  "Alpes / Préalpes": ["Alps / foothills", "Alpes / Prealpes"],
  "Jura / Plateau": ["Jura / Plateau", "Jura / Meseta"],
  "Massif central": ["Massif Central", "Macizo Central"],
  "Vosges": ["Vosges", "Vosgos"],
  "Corse": ["Corsica", "Córcega"],
  "Canaries": ["Canary Islands", "Canarias"],
  "Autres massifs espagnols": ["Other Spanish mountain areas", "Otros macizos españoles"],
  "Autres régions": ["Other regions", "Otras regiones"],
  "Observations passées et carte locale, pas une prévision du jour. Une zone absente peut simplement manquer de données.": ["Historical observations and local map, not a forecast. Missing areas may simply lack data.", "Observaciones históricas y mapa local, no una previsión. Una zona ausente puede carecer de datos."],
  "Saison KK7": ["KK7 season", "Temporada KK7"],
  "Toute l’année": ["All year", "Todo el año"],
  "Hiver (janvier)": ["Winter (January)", "Invierno (enero)"],
  "Printemps (avril)": ["Spring (April)", "Primavera (abril)"],
  "Été (juillet)": ["Summer (July)", "Verano (julio)"],
  "Automne (octobre)": ["Autumn (October)", "Otoño (octubre)"],
  "Heure solaire relative": ["Time after sunrise", "Hora relativa al amanecer"],
  "Toute la journée": ["All day", "Todo el día"],
  "Matin (0–7 h après lever)": ["Morning (0–7 h after sunrise)", "Mañana (0–7 h tras amanecer)"],
  "Milieu de journée (5–11 h après lever)": ["Midday (5–11 h after sunrise)", "Mediodía (5–11 h tras amanecer)"],
  "Fin de journée (7 h et plus)": ["Late day (7 h or more)", "Tarde (7 h o más)"],
  "KK7 : périodes qui se recouvrent, fréquence historique conditionnée par les vols enregistrés. Usage non commercial · CC BY-NC-SA 4.0.": ["KK7: overlapping periods, historical frequency conditioned on recorded flights. Non-commercial use · CC BY-NC-SA 4.0.", "KK7: períodos superpuestos, frecuencia histórica según vuelos registrados. Uso no comercial · CC BY-NC-SA 4.0."],
  "Arbas : 15 zones thermiques, 2 zones d’appui, 1 zone de protection historique. Orange = ascendance, jaune = appui, rouge = protection à confirmer, bleu = import personnel non classé.": ["Arbas: 15 thermal areas, 2 ridge lift areas, 1 historical protection area. Orange = thermal, yellow = ridge lift, red = protection to confirm, blue = unclassified personal import.", "Arbas: 15 zonas térmicas, 2 de apoyo, 1 de protección histórica. Naranja = térmica, amarillo = apoyo, rojo = protección a confirmar, azul = importación personal sin clasificar."],
  "Importer points et zones KML/KMZ": ["Import KML/KMZ points and areas", "Importar puntos y zonas KML/KMZ"],
  "Chargement des tuiles KK7…": ["Loading KK7 tiles…", "Cargando teselas KK7…"],
  "Couche historique KK7 active": ["Historical KK7 layer active", "Capa histórica KK7 activa"],
  "Certaines tuiles KK7 sont indisponibles.": ["Some KK7 tiles are unavailable.", "Algunas teselas KK7 no están disponibles."],
  "points personnels": ["personal points", "puntos personales"],
  "zones personnelles": ["personal areas", "zonas personales"],
  "zones publiques Arbas": ["public Arbas areas", "zonas públicas Arbas"],
  "Zone thermique historique": ["Historical thermal area", "Zona térmica histórica"],
  "Appui relief historique": ["Historical ridge lift", "Apoyo de relieve histórico"],
  "Zone de protection historique · vérifier les restrictions actuelles": ["Historical protection zone · verify current restrictions", "Zona de protección histórica · verificar restricciones actuales"],
  "Zone personnelle non classée": ["Unclassified personal area", "Zona personal sin clasificar"],
  "Source historique non vérifiée aujourd’hui.": ["Historical source not verified today.", "Fuente histórica no verificada hoy."],
  "Point personnel non classé": ["Unclassified personal point", "Punto personal sin clasificar"],
  "Point personnel non classé, pas une prévision de thermique.": ["Unclassified personal point, not a thermal forecast.", "Punto personal sin clasificar, no es una previsión térmica."],
  "décollages référencés après rapprochement": ["listed takeoffs after matching", "despegues referenciados tras conciliación"],
  "atterrissages référencés": ["listed landings", "aterrizajes referenciados"],
  "Provenance et fiabilité": ["Source and reliability", "Procedencia y fiabilidad"],
  "Contributif / statut non validé": ["Community data / status unverified", "Datos contributivos / estado no verificado"],
  "Référentiel FFVL · vérifier la situation actuelle": ["FFVL catalogue · verify current status", "Catálogo FFVL · verificar estado actual"],
  "Accès marche non documenté": ["Hiking access not documented", "Acceso a pie no documentado"],
  "Thermiques historiques du secteur": ["Local historical thermals", "Térmicas históricas de la zona"],
  "Consulte les couches thermiques de la carte. Les observations passées ne garantissent pas une ascendance.": ["See thermal map layers. Past observations do not guarantee lift.", "Consulta las capas térmicas del mapa. Las observaciones pasadas no garantizan ascendencia."],
  "Association déclarée par le club": ["Association reported by the club", "Asociación indicada por el club"],
  "Statut FFVL actif conventionné": ["Active FFVL site with agreement", "Sitio FFVL activo con acuerdo"],
  "Statut à confirmer": ["Status to confirm", "Estado por confirmar"],
  "Afficher plus": ["Show more", "Mostrar más"],
  "Informations et accès (sources)": ["Information and access (sources)", "Información y acceso (fuentes)"],
  "Données contributives France, Espagne et Suisse, ODbL 1.0 ; statut non vérifié.": ["Community data France, Spain and Switzerland, ODbL 1.0; status unverified.", "Datos contributivos Francia, España y Suiza, ODbL 1.0; estado no verificado."],
  "Tuiles historiques à la demande, CC BY-NC-SA 4.0, usage non commercial.": ["On-demand historical tiles, CC BY-NC-SA 4.0, non-commercial use.", "Teselas históricas bajo demanda, CC BY-NC-SA 4.0, uso no comercial."],
  "Carte locale autorisée, zones thermiques et protection historique non actualisée.": ["Authorised local map, thermal areas and historical protection zone not updated.", "Mapa local autorizado, zonas térmicas y zona de protección histórica no actualizada."],
  "Thermiques statistiques issus des vols partagés ; étude uniquement.": ["Statistical thermals from shared flights; study only.", "Térmicas estadísticas de vuelos compartidos; solo estudio."],
  "Cartes de thermiques historiques et modélisés. Aucun routage de vol calculé.": ["Historical and modelled thermal maps. No flight routing.", "Mapas de térmicas históricas y modelizadas. Sin rutas de vuelo."],
  "Accès pour inspection uniquement : statut interdit ou autorisation requise.": ["Inspection only: closed or permission required.", "Solo para inspección: prohibido o requiere permiso."],
  "Tous les atterrissages": ["All landings", "Todos los aterrizajes"],
  "Langue": [
    "Language",
    "Idioma"
  ],
  "Clique sur un pictogramme de parapente sur la carte pour voir les données horaires, les modèles et les informations FFVL.": [
    "Select a paragliding icon on the map to see hourly data, models and FFVL information.",
    "Selecciona un icono de parapente en el mapa para consultar datos horarios, modelos e información FFVL."
  ],
  "Les textes officiels FFVL restent dans leur langue source (français).": [
    "Official FFVL text is preserved in its source language (French).",
    "Los textos oficiales FFVL se conservan en su idioma original (francés)."
  ],
  "Zoom avant": [
    "Zoom in",
    "Acercar"
  ],
  "Zoom arrière": [
    "Zoom out",
    "Alejar"
  ],
  "Assistant météo et planification du parapente en France : vol sur site, marche et vol, cross.": [
    "Paragliding weather and flight planning in France: local flights, hike & fly and cross-country.",
    "Meteorología y planificación de parapente en Francia: vuelo local, hike & fly y distancia."
  ],
  "Paragliding Scout | Assistant parapente": [
    "Paragliding Scout | Paragliding assistant",
    "Paragliding Scout | Asistente de parapente"
  ],
  "Assistant météo parapente": [
    "Paragliding weather assistant",
    "Asistente meteorológico de parapente"
  ],
  "Explorer": [
    "Explore",
    "Explorar"
  ],
  "Sources & méthode": [
    "Sources & methodology",
    "Fuentes y metodología"
  ],
  "Chargement du catalogue…": [
    "Loading site catalogue…",
    "Cargando catálogo de zonas…"
  ],
  "FRANCE · MÉTÉO & VOL LIBRE": [
    "FRANCE · WEATHER & FREE FLIGHT",
    "FRANCIA · METEOROLOGÍA Y VUELO LIBRE"
  ],
  "Trouve ton prochain créneau.": [
    "Find your next flying window.",
    "Encuentra tu próxima ventana de vuelo."
  ],
  "Analyse les conditions, compare les décollages et prépare ton vol.": [
    "Check conditions, compare takeoffs and prepare your flight.",
    "Analiza las condiciones, compara despegues y prepara tu vuelo."
  ],
  "Actualiser les terrains": [
    "Refresh flying sites",
    "Actualizar zonas de vuelo"
  ],
  "Type de vol": [
    "Flight type",
    "Tipo de vuelo"
  ],
  "Vol sur site": [
    "Local flying",
    "Vuelo local"
  ],
  "Orientation et aérologie locale": [
    "Wind direction and local conditions",
    "Orientación y aerología local"
  ],
  "Marche & vol": [
    "Hike & fly",
    "Hike & fly"
  ],
  "Accès, altitude et neige": [
    "Access, elevation and snow",
    "Acceso, altitud y nieve"
  ],
  "Cross": [
    "Cross-country",
    "Vuelo de distancia"
  ],
  "Convection et météo sur parcours": [
    "Convection and route weather",
    "Convección y meteorología en ruta"
  ],
  "Zone": [
    "Area",
    "Zona"
  ],
  "France entière": [
    "All of France",
    "Toda Francia"
  ],
  "Début de la période": [
    "Start date",
    "Fecha de inicio"
  ],
  "Altitude max.": [
    "Max. elevation",
    "Altitud máx."
  ],
  "Toutes altitudes": [
    "All elevations",
    "Todas las altitudes"
  ],
  "Recherche": [
    "Search",
    "Buscar"
  ],
  "Site, commune, département…": [
    "Site, town, department…",
    "Zona, municipio, departamento…"
  ],
  "Analyser 7 jours": [
    "Analyse 7 days",
    "Analizar 7 días"
  ],
  "Critères et filtres avancés": [
    "Advanced criteria and filters",
    "Criterios y filtros avanzados"
  ],
  "Vent moyen min. (km/h)": [
    "Min. mean wind (km/h)",
    "Viento medio mín. (km/h)"
  ],
  "Vent moyen max. (km/h)": [
    "Max. mean wind (km/h)",
    "Viento medio máx. (km/h)"
  ],
  "Rafales max. (km/h)": [
    "Max. gusts (km/h)",
    "Rachas máx. (km/h)"
  ],
  "Visibilité min. (km)": [
    "Min. visibility (km)",
    "Visibilidad mín. (km)"
  ],
  "Plage horaire": [
    "Time window",
    "Franja horaria"
  ],
  "Échantillon par analyse": [
    "Sample per analysis",
    "Muestra por análisis"
  ],
  "48 terrains": [
    "48 sites",
    "48 zonas"
  ],
  "96 terrains": [
    "96 sites",
    "96 zonas"
  ],
  "24 terrains": [
    "24 sites",
    "24 zonas"
  ],
  "Afficher seulement les terrains actifs conventionnés": [
    "Show only active sites with agreements",
    "Mostrar solo zonas activas con convenio"
  ],
  "Mes favoris": [
    "My favourites",
    "Mis favoritos"
  ],
  "Balises sur la carte": [
    "Weather stations on map",
    "Estaciones meteorológicas en el mapa"
  ],
  "Ces seuils sont des filtres de présélection personnalisables, pas des limites de sécurité ni un feu vert de décollage.": [
    "These custom thresholds are screening filters, not safety limits or clearance to launch.",
    "Estos umbrales personalizables son filtros de preselección, no límites de seguridad ni autorización de despegue."
  ],
  "Périmètre de recherche": [
    "Search area",
    "Área de búsqueda"
  ],
  "Périmètre depuis une adresse": [
    "Search area from an address",
    "Área desde una dirección"
  ],
  "France entière · aucun périmètre": [
    "All of France · no search area",
    "Toda Francia · sin perímetro"
  ],
  "Retirer le périmètre": [
    "Remove search area",
    "Eliminar perímetro"
  ],
  "Adresse favorite": [
    "Favourite address",
    "Dirección favorita"
  ],
  "Choisir une adresse favorite…": [
    "Choose a favourite address…",
    "Elige una dirección favorita…"
  ],
  "Adresse de départ": [
    "Starting address",
    "Dirección de origen"
  ],
  "Adresse ou commune": [
    "Address or town",
    "Dirección o municipio"
  ],
  "Rechercher l’adresse": [
    "Find address",
    "Buscar dirección"
  ],
  "Type de périmètre": [
    "Search area type",
    "Tipo de perímetro"
  ],
  "Temps en voiture": [
    "Driving time",
    "Tiempo en coche"
  ],
  "Rayon à vol d’oiseau": [
    "Straight-line radius",
    "Radio en línea recta"
  ],
  "Distance par la route": [
    "Road distance",
    "Distancia por carretera"
  ],
  "Durée maximale": [
    "Maximum duration",
    "Duración máxima"
  ],
  "Appliquer": [
    "Apply",
    "Aplicar"
  ],
  "Adresse trouvée": [
    "Address found",
    "Dirección encontrada"
  ],
  "Choisir cette adresse": [
    "Choose this address",
    "Elegir esta dirección"
  ],
  "Nom du favori (ex. Domicile, Parents)": [
    "Favourite name (e.g. Home, Parents)",
    "Nombre del favorito (p. ej. Casa, Padres)"
  ],
  "Nom de l’adresse favorite": [
    "Favourite address name",
    "Nombre de la dirección favorita"
  ],
  "Enregistrer le favori": [
    "Save favourite",
    "Guardar favorito"
  ],
  "Supprimer le favori": [
    "Delete favourite",
    "Eliminar favorito"
  ],
  "Une adresse à la commune suffit. Recherche et calcul routier via l’IGN ; les favoris restent dans ce navigateur.": [
    "A town-level address is enough. Search and road calculations use IGN; favourites stay in this browser.",
    "Basta con indicar un municipio. Búsqueda y cálculo por carretera mediante IGN; los favoritos permanecen en este navegador."
  ],
  "Calendrier des 7 jours": [
    "7-day calendar",
    "Calendario de 7 días"
  ],
  "Chargement des décollages…": [
    "Loading takeoffs…",
    "Cargando despegues…"
  ],
  "Aucune prévision chargée": [
    "No forecast loaded",
    "Sin previsiones cargadas"
  ],
  "Analyser le lot suivant": [
    "Analyse next batch",
    "Analizar el siguiente lote"
  ],
  "Créneaux à examiner": [
    "Windows to review",
    "Ventanas por revisar"
  ],
  "Sélectionne un terrain ou lance l’analyse.": [
    "Choose a site or start the analysis.",
    "Elige una zona o inicia el análisis."
  ],
  "Carte interactive des terrains de parapente": [
    "Interactive map of paragliding sites",
    "Mapa interactivo de zonas de parapente"
  ],
  "France": [
    "France",
    "Francia"
  ],
  "Tracer parcours": [
    "Draw route",
    "Trazar ruta"
  ],
  "Effacer": [
    "Clear",
    "Borrar"
  ],
  "À examiner": [
    "To review",
    "Por revisar"
  ],
  "Vigilance": [
    "Caution",
    "Precaución"
  ],
  "Non analysé": [
    "Not analysed",
    "Sin analizar"
  ],
  "Hors critères": [
    "Outside criteria",
    "Fuera de criterios"
  ],
  "Fond cartographique indisponible. Les points restent consultables.": [
    "Basemap unavailable. Sites can still be selected.",
    "Mapa base no disponible. Las zonas siguen siendo consultables."
  ],
  "Explore un décollage": [
    "Explore a takeoff",
    "Explora un despegue"
  ],
  "Clique sur un point de la carte pour voir les données horaires, les modèles et les informations FFVL.": [
    "Select a paragliding icon on the map to see hourly data, models and FFVL information.",
    "Selecciona un icono de parapente en el mapa para consultar datos horarios, modelos e información FFVL."
  ],
  "Outil de préparation uniquement.": [
    "Planning tool only.",
    "Solo herramienta de planificación."
  ],
  "Vérifie les conditions au décollage et à l'atterrissage, les restrictions, les espaces aériens, les balises, les dangers locaux et les bulletins officiels. Aucun indicateur ne constitue une autorisation de vol.": [
    "Check conditions at takeoff and landing, restrictions, airspace, weather stations, local hazards and official bulletins. No indicator constitutes clearance to fly.",
    "Comprueba las condiciones en despegue y aterrizaje, restricciones, espacios aéreos, estaciones, peligros locales y boletines oficiales. Ningún indicador autoriza el vuelo."
  ],
  "Vigilance Météo-France": [
    "Météo-France warnings",
    "Avisos de Météo-France"
  ],
  "TRAÇABILITÉ": [
    "TRACEABILITY",
    "TRAZABILIDAD"
  ],
  "Données intégrées, limites et outils de référence.": [
    "Integrated data, limitations and reference tools.",
    "Datos integrados, limitaciones y herramientas de referencia."
  ],
  "Actif": [
    "Active",
    "Activo"
  ],
  "Interdit": [
    "Prohibited",
    "Prohibido"
  ],
  "Non praticable temporairement": [
    "Temporarily unusable",
    "Temporalmente no practicable"
  ],
  "Autorisation requise": [
    "Permission required",
    "Autorización requerida"
  ],
  "Interdit sauf autorisation": [
    "Prohibited unless authorised",
    "Prohibido salvo autorización"
  ],
  "Convention FFVL": [
    "FFVL agreement",
    "Convenio FFVL"
  ],
  "Convention d’usage": [
    "Usage agreement",
    "Convenio de uso"
  ],
  "Convention orale FFVL": [
    "Verbal FFVL agreement",
    "Convenio verbal FFVL"
  ],
  "Autre convention": [
    "Other agreement",
    "Otro convenio"
  ],
  "Propriété FFVL": [
    "FFVL property",
    "Propiedad FFVL"
  ],
  "Sans convention identifiée": [
    "No identified agreement",
    "Sin convenio identificado"
  ],
  "Convention inconnue": [
    "Agreement unknown",
    "Convenio desconocido"
  ],
  "Convention en négociation": [
    "Agreement under negotiation",
    "Convenio en negociación"
  ],
  "GR36 depuis Douelle jusqu’au belvédère d’envol.": [
    "GR36 from Douelle to the takeoff viewpoint.",
    "GR36 desde Douelle hasta el mirador de despegue."
  ],
  "Accès pédestre décrit sur la fiche FFVL depuis le pont de Cazals.": [
    "Walking access from Cazals bridge, described in the FFVL site record.",
    "Acceso a pie desde el puente de Cazals descrito en la ficha FFVL."
  ],
  "Sentier du Roc d’Anglars, à confirmer selon le point de départ.": [
    "Roc d’Anglars path, to be confirmed depending on starting point.",
    "Sendero de Roc d’Anglars, por confirmar según el punto de partida."
  ],
  "Versant nord, randonnée depuis le secteur de Juzet-d’Izaut.": [
    "North slope, hike from the Juzet-d’Izaut area.",
    "Ladera norte, ruta a pie desde la zona de Juzet-d’Izaut."
  ],
  "Métropole & Corse": [
    "Mainland France & Corsica",
    "Francia continental y Córcega"
  ],
  "Outre-mer / hors métropole": [
    "Overseas / outside mainland France",
    "Ultramar / fuera de Francia continental"
  ],
  "Métropole · non renseigné": [
    "Mainland France · unspecified",
    "Francia continental · sin especificar"
  ],
  "décollages FFVL ·": [
    "FFVL takeoffs ·",
    "despegues FFVL ·"
  ],
  "Sélectionne le terrain pour analyser la météo": [
    "Select a site to analyse its weather",
    "Selecciona una zona para analizar su meteorología"
  ],
  "analysés": [
    "analysed",
    "analizados"
  ],
  "À analyser": [
    "To analyse",
    "Por analizar"
  ],
  "à examiner ·": [
    "to review ·",
    "por revisar ·"
  ],
  "vigilance": [
    "caution",
    "precaución"
  ],
  "· balise": [
    "· weather station",
    "· estación meteorológica"
  ],
  "Pas de mesure chargée": [
    "No observation loaded",
    "Sin medición cargada"
  ],
  "Balise FFVL": [
    "FFVL weather station",
    "Estación FFVL"
  ],
  "terrains selon les filtres ·": [
    "sites matching filters ·",
    "zonas según los filtros ·"
  ],
  "évalués pour": [
    "assessed for",
    "evaluados para"
  ],
  "Tri par créneaux respectant les filtres. Ni validation de vol, ni classement absolu.": [
    "Sorted by windows matching filters. Not flight clearance or an absolute ranking.",
    "Ordenado por ventanas que cumplen los filtros. No es autorización de vuelo ni clasificación absoluta."
  ],
  "Explore le catalogue ou analyse un échantillon de terrains.": [
    "Explore the catalogue or analyse a sample of sites.",
    "Explora el catálogo o analiza una muestra de zonas."
  ],
  "h consécutives": [
    "consecutive hours",
    "h consecutivas"
  ],
  "Secteur inconnu": [
    "Unknown wind sector",
    "Sector de viento desconocido"
  ],
  "Accès pédestre documenté": [
    "Walking access documented",
    "Acceso a pie documentado"
  ],
  "Fiche FFVL": [
    "FFVL site record",
    "Ficha FFVL"
  ],
  "Aucun terrain ne correspond. Modifie les filtres.": [
    "No matching sites. Adjust the filters.",
    "No hay zonas coincidentes. Modifica los filtros."
  ],
  "Chargement de la prévision horaire…": [
    "Loading hourly forecast…",
    "Cargando previsión horaria…"
  ],
  "Prévision indisponible :": [
    "Forecast unavailable:",
    "Previsión no disponible:"
  ],
  ". Réessaie plus tard.": [
    ". Try again later.",
    ". Inténtalo más tarde."
  ],
  "Réessayer": [
    "Retry",
    "Reintentar"
  ],
  "Convention non renseignée": [
    "Agreement not specified",
    "Convenio sin especificar"
  ],
  "Statut ou convention non validés. Ce terrain est exclu des opportunités recommandées.": [
    "Status or agreement not confirmed. This site is excluded from recommended opportunities.",
    "Estado o convenio no confirmados. Esta zona queda excluida de las oportunidades recomendadas."
  ],
  "Vent favorable non renseigné": [
    "Favourable wind sector not specified",
    "Orientación de viento favorable no indicada"
  ],
  "Ajouter ou retirer des favoris": [
    "Add or remove from favourites",
    "Añadir o quitar de favoritos"
  ],
  "Prévision non chargée.": [
    "Forecast not loaded.",
    "Previsión no cargada."
  ],
  "Comparer ECMWF / ICON / GFS / Météo-France": [
    "Compare ECMWF / ICON / GFS / Météo-France",
    "Comparar ECMWF / ICON / GFS / Météo-France"
  ],
  "Accès & terrains": [
    "Access & sites",
    "Acceso y zonas"
  ],
  "Marche documentée": [
    "Documented hike",
    "Acceso a pie documentado"
  ],
  "Accès randonnée non qualifié.": [
    "Hiking access not verified.",
    "Acceso a pie no verificado."
  ],
  "Marche depuis parking FFVL :": [
    "Walk from FFVL car park:",
    "Caminata desde aparcamiento FFVL:"
  ],
  "min (pas le temps depuis l’atterrissage).": [
    "min (not the time from the landing site).",
    "min (no desde el aterrizaje)."
  ],
  "Topo / accès": [
    "Route / access",
    "Ruta / acceso"
  ],
  "Description du site": [
    "Site description",
    "Descripción de la zona"
  ],
  "Conditions idéales": [
    "Ideal conditions",
    "Condiciones ideales"
  ],
  "Restrictions aériennes déclarées": [
    "Reported airspace restrictions",
    "Restricciones aéreas declaradas"
  ],
  "Atterrissages référencés proches (association non vérifiée)": [
    "Nearby listed landings (association not verified)",
    "Aterrizajes cercanos registrados (asociación no verificada)"
  ],
  "Statut à vérifier": [
    "Check status",
    "Verificar estado"
  ],
  "Balises les plus proches": [
    "Nearest weather stations",
    "Estaciones meteorológicas más cercanas"
  ],
  "Relevé non disponible ici": [
    "Observation unavailable here",
    "Medición no disponible aquí"
  ],
  "Actualiser les balises": [
    "Refresh weather stations",
    "Actualizar estaciones meteorológicas"
  ],
  "Topos Pyrénées": [
    "Pyrenees route guides",
    "Guías de rutas de los Pirineos"
  ],
  "Données horaires indisponibles pour cette date.": [
    "No hourly data available for this date.",
    "No hay datos horarios para esta fecha."
  ],
  "h dans les filtres": [
    "h within filters",
    "h dentro de los filtros"
  ],
  "Vent moyen": [
    "Mean wind",
    "Viento medio"
  ],
  "Rafales": [
    "Gusts",
    "Rachas"
  ],
  "Température": [
    "Temperature",
    "Temperatura"
  ],
  "Neige modélisée": [
    "Modelled snow",
    "Nieve modelizada"
  ],
  "Visibilité": [
    "Visibility",
    "Visibilidad"
  ],
  "Nuages bas": [
    "Low clouds",
    "Nubes bajas"
  ],
  "Couche limite (modèle)": [
    "Boundary layer (model)",
    "Capa límite (modelo)"
  ],
  "Vent 850 hPa": [
    "850 hPa wind",
    "Viento a 850 hPa"
  ],
  "Prévision 10 m sur maille météo. Les vents réels au relief peuvent différer fortement.": [
    "10 m forecast over a weather grid. Actual winds near terrain may differ significantly.",
    "Previsión a 10 m sobre una malla meteorológica. Los vientos reales en el relieve pueden diferir mucho."
  ],
  "Échéance lointaine : confiance réduite.": [
    "Long-range forecast: lower confidence.",
    "Previsión a largo plazo: menor confianza."
  ],
  "Heure": [
    "Time",
    "Hora"
  ],
  "Vent": [
    "Wind",
    "Viento"
  ],
  "Raf.": [
    "Gusts",
    "Rachas"
  ],
  "Dir.": [
    "Dir.",
    "Dir."
  ],
  "Pluie": [
    "Rain",
    "Lluvia"
  ],
  "Nuages": [
    "Clouds",
    "Nubes"
  ],
  "Unités : km/h, mm, % de nuages bas. Vert pâle = satisfait les filtres horaires, pas un feu vert.": [
    "Units: km/h, mm, % low cloud. Pale green = matches hourly filters, not clearance to fly.",
    "Unidades: km/h, mm, % de nubes bajas. Verde claro = cumple filtros horarios, no autorización de vuelo."
  ],
  "Couche limite et rayonnement sont des indices, pas des plafonds ni des vario.": [
    "Boundary layer and solar radiation are indicators, not ceiling or climb-rate predictions.",
    "La capa límite y la radiación son indicadores, no predicciones de techo ni ascenso."
  ],
  "Chargement des modèles indépendants…": [
    "Loading independent models…",
    "Cargando modelos independientes…"
  ],
  "Comparaison indisponible :": [
    "Comparison unavailable:",
    "Comparación no disponible:"
  ],
  "Modèle": [
    "Model",
    "Modelo"
  ],
  "Comparaison insuffisante.": [
    "Insufficient comparison.",
    "Comparación insuficiente."
  ],
  "Désaccord significatif entre modèles : prudence accrue.": [
    "Significant disagreement between models: extra caution.",
    "Desacuerdo significativo entre modelos: extrema la prudencia."
  ],
  "Accord relatif des modèles sur les variables affichées, sans garantie locale.": [
    "Relative agreement between models for displayed variables, without local guarantees.",
    "Acuerdo relativo entre los modelos para las variables mostradas, sin garantía local."
  ],
  "Les tirets signalent une échéance indisponible.": [
    "Dashes indicate unavailable forecast data.",
    "Los guiones indican que no hay previsión disponible."
  ],
  "Le vent minimum dépasse le maximum.": [
    "Minimum wind exceeds maximum wind.",
    "El viento mínimo supera el máximo."
  ],
  "Tous les terrains filtrés ont déjà été analysés.": [
    "All filtered sites have already been analysed.",
    "Todas las zonas filtradas ya se han analizado."
  ],
  "Analyse": [
    "Analysing",
    "Analizando"
  ],
  "terrains…": [
    "sites…",
    "zonas…"
  ],
  "Réponse incomplète": [
    "Incomplete response",
    "Respuesta incompleta"
  ],
  "terrains évalués": [
    "sites assessed",
    "zonas evaluadas"
  ],
  "indisponibles (": [
    "unavailable (",
    "no disponibles ("
  ],
  "Format non reconnu": [
    "Unrecognised format",
    "Formato no reconocido"
  ],
  "Mesures indisponibles · réessayer": [
    "Observations unavailable · retry",
    "Mediciones no disponibles · reintentar"
  ],
  "Limite : 12 points par analyse météo.": [
    "Limit: 12 points per weather analysis.",
    "Límite: 12 puntos por análisis meteorológico."
  ],
  "Point": [
    "Point",
    "Punto"
  ],
  "Terminer le tracé": [
    "Finish route",
    "Terminar trazado"
  ],
  "Météo le long du parcours cross": [
    "Cross-country route weather",
    "Meteorología a lo largo de la ruta"
  ],
  "Active le tracé et clique sur la carte pour dessiner des points. Analyse météo ponctuelle, pas un routage de vol : ni thermiques historiques, ni trajectoire sûre, ni validation d’espaces aériens.": [
    "Enable route drawing and click the map to add points. Point weather analysis, not flight routing: no historical thermals, safe trajectory or airspace clearance.",
    "Activa el trazado y pulsa el mapa para añadir puntos. Análisis meteorológico puntual, no navegación de vuelo: sin térmicas históricas, trayectoria segura ni validación del espacio aéreo."
  ],
  "points ·": [
    "points ·",
    "puntos ·"
  ],
  "km à vol d’oiseau": [
    "km straight-line",
    "km en línea recta"
  ],
  "Analyser les points pour": [
    "Analyse points for",
    "Analizar puntos para"
  ],
  "Retirer le dernier point": [
    "Remove last point",
    "Eliminar último punto"
  ],
  "ThermiXC · thermiques historiques": [
    "ThermiXC · historical thermals",
    "ThermiXC · térmicas históricas"
  ],
  "Chargement des prévisions aux points…": [
    "Loading forecasts at route points…",
    "Cargando previsiones en los puntos…"
  ],
  "Données incomplètes": [
    "Incomplete data",
    "Datos incompletos"
  ],
  "Distance": [
    "Distance",
    "Distancia"
  ],
  "Vent 10 m": [
    "10 m wind",
    "Viento a 10 m"
  ],
  "Couche limite": [
    "Boundary layer",
    "Capa límite"
  ],
  "Couche limite modélisée : ne représente pas un plafond garanti. Le niveau 850 hPa peut être sous le relief ; vérifier les coupes, le relief, les NOTAM et chaque zone traversée.": [
    "Modelled boundary layer is not a guaranteed ceiling. The 850 hPa level may be below terrain; check cross-sections, terrain, NOTAMs and every area crossed.",
    "La capa límite modelizada no representa un techo garantizado. El nivel de 850 hPa puede estar por debajo del relieve; comprueba perfiles, relieve, NOTAM y cada zona atravesada."
  ],
  "Prévisions parcours indisponibles :": [
    "Route forecasts unavailable:",
    "Previsiones de ruta no disponibles:"
  ],
  "Nouvelle période · lance une analyse": [
    "New period · start an analysis",
    "Nuevo período · inicia un análisis"
  ],
  "Actualisation…": [
    "Refreshing…",
    "Actualizando…"
  ],
  "Format inconnu": [
    "Unknown format",
    "Formato desconocido"
  ],
  "Terrains actualisés": [
    "Sites refreshed",
    "Zonas actualizadas"
  ],
  "Échec · réessayer": [
    "Failed · retry",
    "Error · reintentar"
  ],
  "Départ :": [
    "Start:",
    "Origen:"
  ],
  "Distance maximale": [
    "Maximum distance",
    "Distancia máxima"
  ],
  "Aucun périmètre": [
    "No search area",
    "Sin perímetro"
  ],
  "Adresse sélectionnée. Choisis le périmètre et clique sur Appliquer.": [
    "Address selected. Choose the search area and click Apply.",
    "Dirección seleccionada. Elige el perímetro y pulsa Aplicar."
  ],
  "Saisis une adresse ou une commune (au moins 3 caractères).": [
    "Enter an address or town (at least 3 characters).",
    "Introduce una dirección o municipio (al menos 3 caracteres)."
  ],
  "Recherche dans le référentiel d’adresses IGN…": [
    "Searching the IGN address database…",
    "Buscando en el registro de direcciones IGN…"
  ],
  "Aucun résultat trouvé": [
    "No results found",
    "No se encontraron resultados"
  ],
  "Sélectionne le résultat correspondant à ton adresse.": [
    "Select the result matching your address.",
    "Selecciona el resultado que corresponda a tu dirección."
  ],
  "Recherche indisponible :": [
    "Search unavailable:",
    "Búsqueda no disponible:"
  ],
  "Recherche puis confirme la nouvelle adresse. Le périmètre actif reste inchangé.": [
    "Search and confirm the new address. The active area remains unchanged.",
    "Busca y confirma la nueva dirección. El perímetro activo no cambia."
  ],
  "Donne un nom à ce favori (Domicile, Parents…).": [
    "Give this favourite a name (Home, Parents…).",
    "Pon un nombre a este favorito (Casa, Padres…)."
  ],
  "Adresse favorite enregistrée dans ce navigateur.": [
    "Favourite address saved in this browser.",
    "Dirección favorita guardada en este navegador."
  ],
  "Favori disponible pour cette session uniquement : stockage navigateur indisponible.": [
    "Favourite available for this session only: browser storage unavailable.",
    "Favorito disponible solo durante esta sesión: almacenamiento del navegador no disponible."
  ],
  "Favori supprimé. L’adresse actuellement choisie reste utilisable.": [
    "Favourite removed. The currently selected address remains usable.",
    "Favorito eliminado. La dirección seleccionada sigue disponible."
  ],
  "Calcul du rayon…": [
    "Calculating radius…",
    "Calculando radio…"
  ],
  "Calcul sur le réseau routier IGN (sans trafic en temps réel)…": [
    "Calculating using the IGN road network (without live traffic)…",
    "Calculando sobre la red vial IGN (sin tráfico en tiempo real)…"
  ],
  "Zone routière absente ou non valide": [
    "Road area missing or invalid",
    "Zona vial ausente o no válida"
  ],
  "décollages correspondent aux filtres.": [
    "takeoffs match the filters.",
    "despegues cumplen los filtros."
  ],
  "Rayon géographique, pas une distance routière.": [
    "Geographic radius, not road distance.",
    "Radio geográfico, no distancia por carretera."
  ],
  "Zone d’accessibilité approximative, hors trafic. Les coordonnées FFVL sont celles des décollages ; parking et marche à vérifier.": [
    "Approximate accessibility area, excluding traffic. FFVL coordinates refer to takeoffs; check parking and walking access.",
    "Área de accesibilidad aproximada, sin tráfico. Las coordenadas FFVL corresponden a despegues; comprueba aparcamiento y acceso a pie."
  ],
  "Calcul indisponible :": [
    "Calculation unavailable:",
    "Cálculo no disponible:"
  ],
  ". Le périmètre précédent est conservé. Essaie une durée plus courte ou le rayon géographique.": [
    ". The previous area is retained. Try a shorter duration or geographic radius.",
    ". Se conserva el perímetro anterior. Prueba una duración menor o el radio geográfico."
  ],
  "Périmètre retiré. Les autres filtres restent actifs.": [
    "Search area removed. Other filters remain active.",
    "Perímetro eliminado. Los demás filtros siguen activos."
  ],
  "FFVL · Terrains": [
    "FFVL · Sites",
    "FFVL · Zonas"
  ],
  "FFVL · Balises": [
    "FFVL · Weather stations",
    "FFVL · Estaciones"
  ],
  "Intégré": [
    "Integrated",
    "Integrado"
  ],
  "Catalogue national de décollages et atterrissages, statut, conventions, orientations et consignes. Snapshot du 21/12/2026, actualisation à la demande.": [
    "National catalogue of takeoffs and landings, status, agreements, wind sectors and guidance. Snapshot from 21/12/2026, refresh on demand.",
    "Catálogo nacional de despegues y aterrizajes, estado, convenios, orientaciones e instrucciones. Datos del 21/12/2026, actualización bajo demanda."
  ],
  "Coordonnées des balises et relevés publics. Certains partenaires et balises n’ont pas de mesure dans cette API.": [
    "Station coordinates and public observations. Some partner stations do not provide readings through this API.",
    "Coordenadas de estaciones y mediciones públicas. Algunas estaciones asociadas no proporcionan mediciones en esta API."
  ],
  "Prévisions directes et comparaison ECMWF, GFS, ICON et Météo-France. Attribution CC BY 4.0, usage personnel.": [
    "Direct forecasts and ECMWF, GFS, ICON and Météo-France comparison. CC BY 4.0 attribution, personal use.",
    "Previsiones directas y comparación ECMWF, GFS, ICON y Météo-France. Atribución CC BY 4.0, uso personal."
  ],
  "Géocodage BAN et isochrones/isodistances en voiture sur réseau BD TOPO. Temps hors trafic et zone approximative ; adresses favorites stockées localement.": [
    "BAN geocoding and driving isochrones/isodistances on the BD TOPO network. Travel times exclude traffic and areas are approximate; favourite addresses are stored locally.",
    "Geocodificación BAN e isócronas/isodistancias en coche sobre la red BD TOPO. Tiempos sin tráfico y zonas aproximadas; direcciones favoritas almacenadas localmente."
  ],
  "Fond cartographique OSM, sans itinéraire de randonnée calculé. Vérifier la praticabilité des chemins.": [
    "OSM basemap, without calculated hiking routes. Check trail accessibility.",
    "Mapa base OSM, sin rutas a pie calculadas. Comprueba el estado de los caminos."
  ],
  "Lien spécialisé": [
    "Specialist link",
    "Enlace especializado"
  ],
  "HREM régional de 2,5 km, horizon annoncé jusqu’à 5 jours : coupes, aérologie. Pas de flux HREM intégré ici.": [
    "Regional 2.5 km HREM, advertised horizon up to 5 days: cross-sections and local aerology. No integrated HREM feed here.",
    "HREM regional de 2,5 km, horizonte anunciado de hasta 5 días: perfiles y aerología. Sin flujo HREM integrado aquí."
  ],
  "Contrôle local des conditions, terrains, webcams, balises et espaces aériens.": [
    "Local checks of conditions, sites, webcams, stations and airspace.",
    "Comprobación local de condiciones, zonas, webcams, estaciones y espacio aéreo."
  ],
  "Cartes de thermiques historiques et modélisés. Les hotspots et le routage thermique ne sont pas intégrés à cette version.": [
    "Maps of historical and modelled thermals. Hotspots and thermal routing are not integrated in this version.",
    "Mapas de térmicas históricas y modelizadas. Los puntos calientes y rutas térmicas no están integrados en esta versión."
  ],
  "Cartes météo et sondages de modèles.": [
    "Weather maps and model soundings.",
    "Mapas meteorológicos y sondeos de modelos."
  ],
  "API sous conditions": [
    "API subject to conditions",
    "API sujeta a condiciones"
  ],
  "Visualisation multi-modèles. L’API de test renvoie des données modifiées ; la production nécessite une offre professionnelle, non activée.": [
    "Multi-model visualisation. The test API returns modified data; production requires a professional plan, not activated.",
    "Visualización multimodelo. La API de prueba devuelve datos modificados; producción requiere un plan profesional, no activado."
  ],
  "Compte requis": [
    "Account required",
    "Cuenta necesaria"
  ],
  "API officielle disponible avec compte. Quelques données de ces modèles sont accessibles par Open-Meteo ; flux directs non activés.": [
    "Official API available with an account. Some model data are accessible through Open-Meteo; direct feeds are not enabled.",
    "API oficial disponible con cuenta. Algunos datos de estos modelos son accesibles mediante Open-Meteo; flujos directos no activados."
  ],
  "Topos": [
    "Route guides",
    "Guías de rutas"
  ],
  "Accès, orientations, descriptions de randonnée. Pas d’import massif ni de droit d’accès présumé.": [
    "Access, wind sectors and hike descriptions. No bulk import or assumed access rights.",
    "Accesos, orientaciones y descripciones de senderismo. Sin importación masiva ni derechos de acceso supuestos."
  ],
  "Lien expérimental": [
    "Experimental link",
    "Enlace experimental"
  ],
  "Indices statistiques de potentiel de vol et cross sur la base de modèles météo et de vols historiques.": [
    "Statistical indicators of flight and cross-country potential based on weather models and historical flights.",
    "Indicadores estadísticos del potencial de vuelo y distancia basados en modelos meteorológicos y vuelos históricos."
  ],
  "Contrôle réglementaire": [
    "Regulatory checks",
    "Comprobación normativa"
  ],
  "NOTAM et cartes officielles à contrôler ; aucune validation automatique de l’espace aérien.": [
    "Check NOTAMs and official charts; no automatic airspace clearance.",
    "Consulta NOTAM y cartas oficiales; sin validación automática del espacio aéreo."
  ],
  "Modèles météo IA expérimentaux, non employés pour les conclusions de vol.": [
    "Experimental AI weather models, not used for flight conclusions.",
    "Modelos meteorológicos experimentales de IA, no utilizados para conclusiones de vuelo."
  ],
  "Prévisions de vol à voile et indices de convection.": [
    "Soaring forecasts and convection indicators.",
    "Previsiones de vuelo a vela e indicadores de convección."
  ],
  "Observations complémentaires de réseaux de balises.": [
    "Additional observations from weather station networks.",
    "Observaciones complementarias de redes de estaciones."
  ],
  "Consulter la source": [
    "View source",
    "Consultar fuente"
  ],
  "Comment l’analyse fonctionne": [
    "How the analysis works",
    "Cómo funciona el análisis"
  ],
  "Les terrains sont filtrés selon leur fonction parapente, statut, convention, région et altitude. La base FFVL n’est pas exhaustive pour les sommets sauvages.": [
    "Sites are filtered by paragliding use, status, agreement, region and elevation. The FFVL database does not include every informal mountain takeoff.",
    "Las zonas se filtran por uso de parapente, estado, convenio, región y altitud. La base FFVL no es exhaustiva para despegues de montaña no registrados."
  ],
  "Les périmètres routiers de l’IGN sont des zones estimées sur le réseau BD TOPO, hors trafic en temps réel ; l’inclusion est évaluée aux coordonnées FFVL du décollage, pas au parking. Le rayon géographique est calculé à vol d’oiseau. Aucune adresse favorite n’est enregistrée sur le serveur.": [
    "IGN road areas are estimates on the BD TOPO network without live traffic; inclusion uses FFVL takeoff coordinates, not parking. Geographic radius is straight-line distance. No favourite address is saved on the server.",
    "Los perímetros viales IGN son estimaciones sobre la red BD TOPO, sin tráfico en tiempo real; la inclusión usa las coordenadas FFVL del despegue, no del aparcamiento. El radio geográfico se calcula en línea recta. Ninguna dirección favorita se guarda en el servidor."
  ],
  "L’analyse nationale se fait par lots représentatifs des régions (48 terrains par défaut). Le nombre de terrains réellement évalués est affiché ; on peut continuer avec le lot suivant. Ce n’est pas une analyse exhaustive implicite.": [
    "National analysis uses regionally representative batches (48 sites by default). The actual number assessed is shown; the next batch can be analysed. This does not imply exhaustive analysis.",
    "El análisis nacional se realiza por lotes representativos de las regiones (48 zonas por defecto). Se muestra el número real evaluado; se puede continuar con el siguiente lote. No implica un análisis exhaustivo."
  ],
  "Une heure est présélectionnée si les données requises sont disponibles et dans les seuils personnalisés : secteur de vent, vent et rafales, pluie, visibilité. Deux heures consécutives sont exigées. Les consignes locales ou l’absence de convention dégradent le résultat.": [
    "An hour is shortlisted when required data are available and within custom thresholds: wind sector, mean wind and gusts, rain and visibility. Two consecutive hours are required. Local guidance or a missing agreement downgrades the result.",
    "Una hora se preselecciona si los datos requeridos están disponibles y dentro de los umbrales: sector de viento, viento y rachas, lluvia y visibilidad. Se exigen dos horas consecutivas. Las instrucciones locales o la ausencia de convenio degradan el resultado."
  ],
  "En marche et vol, seuls les accès documentés sont listés et l’enneigement modélisé est évalué. Un accès indiqué par rapport au parking ne constitue pas un itinéraire complet depuis le bas.": [
    "For hike & fly, only documented access is listed and modelled snow is assessed. A walk from parking does not constitute a complete route from the valley.",
    "En hike & fly solo se muestran accesos documentados y se evalúa la nieve modelizada. Un acceso desde el aparcamiento no constituye una ruta completa desde el valle."
  ],
  "En cross, rayonnement solaire et hauteur de couche limite sont de simples indices de convection, pas des estimations certifiées de thermiques, de plafonds ou de kilomètres de vol.": [
    "For cross-country, solar radiation and boundary-layer height are only convection indicators, not certified estimates of thermals, ceilings or flight distances.",
    "En distancia, la radiación solar y la altura de la capa límite son solo indicadores de convección, no estimaciones certificadas de térmicas, techos o kilómetros de vuelo."
  ],
  "Les prévisions horaires sont des données de grille, non des mesures au décollage. L’accord multi-modèle est évalué sur demande ; les échéances lointaines demeurent incertaines. Aucun seuil ne garantit un vol sûr.": [
    "Hourly forecasts are gridded data, not takeoff measurements. Model agreement is assessed on demand; long-range forecasts remain uncertain. No threshold guarantees a safe flight.",
    "Las previsiones horarias son datos de malla, no mediciones en el despegue. El acuerdo multimodelo se evalúa bajo demanda; las previsiones lejanas siguen siendo inciertas. Ningún umbral garantiza un vuelo seguro."
  ],
  "Les données météo sont issues d’Open-Meteo (CC BY 4.0). Le catalogue et les balises sont issus de la FFVL (Licence Ouverte 2.0). Fond de carte © contributeurs OpenStreetMap (ODbL).": [
    "Weather data are from Open-Meteo (CC BY 4.0). Catalogue and stations are from FFVL (Open Licence 2.0). Basemap © OpenStreetMap contributors (ODbL).",
    "Datos meteorológicos de Open-Meteo (CC BY 4.0). Catálogo y estaciones de FFVL (Licencia Abierta 2.0). Mapa base © colaboradores de OpenStreetMap (ODbL)."
  ],
  "Choisis une date, puis lance la recherche météo.": [
    "Choose a date, then start the weather search.",
    "Elige una fecha y comienza la búsqueda meteorológica."
  ],
  "Catalogue indisponible": [
    "Catalogue unavailable",
    "Catálogo no disponible"
  ],
  "Impossible de charger le catalogue :": [
    "Unable to load catalogue:",
    "No se pudo cargar el catálogo:"
  ],
  "Prévision non disponible": [
    "Forecast unavailable",
    "Previsión no disponible"
  ],
  "Données météo incomplètes": [
    "Incomplete weather data",
    "Datos meteorológicos incompletos"
  ],
  "Données manquantes": [
    "Missing data",
    "Faltan datos"
  ],
  "Vent moyen hors seuil": [
    "Mean wind outside threshold",
    "Viento medio fuera de umbral"
  ],
  "Rafales hors seuil": [
    "Gusts outside threshold",
    "Rachas fuera de umbral"
  ],
  "Précipitations": [
    "Precipitation",
    "Precipitaciones"
  ],
  "Orientation inconnue": [
    "Unknown wind sector",
    "Orientación desconocida"
  ],
  "Vent hors secteur": [
    "Wind outside sector",
    "Viento fuera de sector"
  ],
  "Neige / donnée absente": [
    "Snow / missing data",
    "Nieve / falta de datos"
  ],
  "Indices de convection faibles": [
    "Weak convection indicators",
    "Indicadores de convección bajos"
  ],
  "Instabilité à examiner": [
    "Instability to review",
    "Inestabilidad por revisar"
  ],
  "Heures consécutives dans les filtres": [
    "Consecutive hours matching filters",
    "Horas consecutivas dentro de los filtros"
  ],
  "Créneau trop court": [
    "Window too short",
    "Ventana demasiado corta"
  ],
  "Statut ou convention à confirmer": [
    "Status or agreement to confirm",
    "Estado o convenio por confirmar"
  ],
  "Orientation non renseignée": [
    "Wind sector not specified",
    "Orientación sin especificar"
  ],
  "Accès pédestre non documenté": [
    "Walking access not documented",
    "Acceso a pie no documentado"
  ],
  "Consignes locales à consulter": [
    "Check local guidance",
    "Consulta las instrucciones locales"
  ],
  "Périmètre hors limites": [
    "Search area outside limits",
    "Perímetro fuera de límites"
  ],
  "en voiture": [
    "by car",
    "en coche"
  ],
  "km par la route": [
    "km by road",
    "km por carretera"
  ],
  "Observations": [
    "Observations",
    "Observaciones"
  ],
  "<option value=\"all\">France entière</option><option value=\"metro\">Métropole & Corse</option>": [
    "<option value=\"all\">All of France</option><option value=\"metro\">Mainland France & Corsica</option>",
    "<option value=\"all\">Toda Francia</option><option value=\"metro\">Francia continental y Córcega</option>"
  ],
  " décollages FFVL · ": [
    " FFVL takeoffs · ",
    " despegues FFVL · "
  ],
  " analysés": [
    " analysed",
    " analizados"
  ],
  " à examiner · ": [
    " to review · ",
    " por revisar · "
  ],
  " vigilance": [
    " caution",
    " precaución"
  ],
  " · balise": [
    " · weather station",
    " · estación meteorológica"
  ],
  " terrains selon les filtres · ": [
    " sites matching filters · ",
    " zonas según los filtros · "
  ],
  " évalués pour ": [
    " assessed for ",
    " evaluados para "
  ],
  " h consécutives": [
    " consecutive hours",
    " h consecutivas"
  ],
  "<p class=\"list-note\">Aucun terrain ne correspond. Modifie les filtres.</p>": [
    "<p class=\"list-note\">No matching sites. Adjust the filters.</p>",
    "<p class=\"list-note\">No hay zonas coincidentes. Modifica los filtros.</p>"
  ],
  "<p>Chargement de la prévision horaire…</p>": [
    "<p>Loading hourly forecast…</p>",
    "<p>Cargando previsión horaria…</p>"
  ],
  "<div class=\"notice\">Prévision indisponible : ": [
    "<div class=\"notice\">Forecast unavailable: ",
    "<div class=\"notice\">Previsión no disponible: "
  ],
  ". Réessaie plus tard.</div><button class=\"secondary fullwidth\" id=\"retryDetail\">Réessayer</button>": [
    ". Try again later.</div><button class=\"secondary fullwidth\" id=\"retryDetail\">Retry</button>",
    ". Inténtalo más tarde.</div><button class=\"secondary fullwidth\" id=\"retryDetail\">Reintentar</button>"
  ],
  "<p class=\"notice badnotice\">Statut ou convention non validés. Ce terrain est exclu des opportunités recommandées.</p>": [
    "<p class=\"notice badnotice\">Status or agreement not confirmed. This site is excluded from recommended opportunities.</p>",
    "<p class=\"notice badnotice\">Estado o convenio no confirmados. Esta zona queda excluida de las oportunidades recomendadas.</p>"
  ],
  "</span></div><button class=\"star\" id=\"star\" title=\"Ajouter ou retirer des favoris\">": [
    "</span></div><button class=\"star\" id=\"star\" title=\"Add or remove from favourites\">",
    "</span></div><button class=\"star\" id=\"star\" title=\"Añadir o quitar de favoritos\">"
  ],
  "<p>Prévision non chargée.</p>": [
    "<p>Forecast not loaded.</p>",
    "<p>Previsión no cargada.</p>"
  ],
  "</div><button class=\"secondary fullwidth\" id=\"compare\">Comparer ECMWF / ICON / GFS / Météo-France</button><div id=\"models\">": [
    "</div><button class=\"secondary fullwidth\" id=\"compare\">Compare ECMWF / ICON / GFS / Météo-France</button><div id=\"models\">",
    "</div><button class=\"secondary fullwidth\" id=\"compare\">Comparar ECMWF / ICON / GFS / Météo-France</button><div id=\"models\">"
  ],
  "</div><h4>Accès & terrains</h4>": [
    "</div><h4>Access & sites</h4>",
    "</div><h4>Acceso y zonas</h4>"
  ],
  "<p><b>Marche documentée</b> ": [
    "<p><b>Documented hike</b> ",
    "<p><b>Acceso a pie documentado</b> "
  ],
  "<p>Accès randonnée non qualifié.</p>": [
    "<p>Hiking access not verified.</p>",
    "<p>Acceso a pie no verificado.</p>"
  ],
  "<p>Marche depuis parking FFVL : ": [
    "<p>Walk from FFVL car park: ",
    "<p>Caminata desde aparcamiento FFVL: "
  ],
  " min (pas le temps depuis l’atterrissage).</p>": [
    " min (not the time from the landing site).</p>",
    " min (no desde el aterrizaje).</p>"
  ],
  "<p class=\"meta\">Atterrissages référencés proches (association non vérifiée)</p>": [
    "<p class=\"meta\">Nearby listed landings (association not verified)</p>",
    "<p class=\"meta\">Aterrizajes cercanos registrados (asociación no verificada)</p>"
  ],
  "<h4>Balises les plus proches</h4>": [
    "<h4>Nearest weather stations</h4>",
    "<h4>Estaciones meteorológicas más cercanas</h4>"
  ],
  "<br>Relevé non disponible ici": [
    "<br>Observation unavailable here",
    "<br>Medición no disponible aquí"
  ],
  "<button class=\"secondary fullwidth\" id=\"stationRefresh\">Actualiser les balises</button><div class=\"source-links\"><a href=\"https://meteo-parapente.com/\" target=\"_blank\" rel=\"noopener\">Météo-Parapente</a><a href=\"https://www.windy.com/": [
    "<button class=\"secondary fullwidth\" id=\"stationRefresh\">Refresh weather stations</button><div class=\"source-links\"><a href=\"https://meteo-parapente.com/\" target=\"_blank\" rel=\"noopener\">Météo-Parapente</a><a href=\"https://www.windy.com/",
    "<button class=\"secondary fullwidth\" id=\"stationRefresh\">Actualizar estaciones meteorológicas</button><div class=\"source-links\"><a href=\"https://meteo-parapente.com/\" target=\"_blank\" rel=\"noopener\">Météo-Parapente</a><a href=\"https://www.windy.com/"
  ],
  "\" target=\"_blank\" rel=\"noopener\">Windy</a><a href=\"https://www.sia.aviation-civile.gouv.fr/\" target=\"_blank\" rel=\"noopener\">SIA / NOTAM</a><a href=\"https://sites.google.com/view/volrando-pyrenees\" target=\"_blank\" rel=\"noopener\">Topos Pyrénées</a></div></div>": [
    "\" target=\"_blank\" rel=\"noopener\">Windy</a><a href=\"https://www.sia.aviation-civile.gouv.fr/\" target=\"_blank\" rel=\"noopener\">SIA / NOTAM</a><a href=\"https://sites.google.com/view/volrando-pyrenees\" target=\"_blank\" rel=\"noopener\">Pyrenees route guides</a></div></div>",
    "\" target=\"_blank\" rel=\"noopener\">Windy</a><a href=\"https://www.sia.aviation-civile.gouv.fr/\" target=\"_blank\" rel=\"noopener\">SIA / NOTAM</a><a href=\"https://sites.google.com/view/volrando-pyrenees\" target=\"_blank\" rel=\"noopener\">Guías de rutas de los Pirineos</a></div></div>"
  ],
  "<p>Données horaires indisponibles pour cette date.</p>": [
    "<p>No hourly data available for this date.</p>",
    "<p>No hay datos horarios para esta fecha.</p>"
  ],
  " h dans les filtres": [
    " h within filters",
    " h dentro de los filtros"
  ],
  "</div><p>Prévision 10 m sur maille météo. Les vents réels au relief peuvent différer fortement. ": [
    "</div><p>10 m forecast over a weather grid. Actual winds near terrain may differ significantly. ",
    "</div><p>Previsión a 10 m sobre una malla meteorológica. Los vientos reales en el relieve pueden diferir mucho. "
  ],
  "</p><table class=\"hourly\"><thead><tr><th>Heure</th><th>Vent</th><th>Raf.</th><th>Dir.</th><th>Pluie</th><th>Nuages</th></tr></thead><tbody>": [
    "</p><table class=\"hourly\"><thead><tr><th>Time</th><th>Wind</th><th>Gusts</th><th>Dir.</th><th>Rain</th><th>Clouds</th></tr></thead><tbody>",
    "</p><table class=\"hourly\"><thead><tr><th>Hora</th><th>Viento</th><th>Rachas</th><th>Dir.</th><th>Lluvia</th><th>Nubes</th></tr></thead><tbody>"
  ],
  "</tbody></table><p>Unités : km/h, mm, % de nuages bas. Vert pâle = satisfait les filtres horaires, pas un feu vert. ": [
    "</tbody></table><p>Units: km/h, mm, % low cloud. Pale green = matches hourly filters, not clearance to fly. ",
    "</tbody></table><p>Unidades: km/h, mm, % de nubes bajas. Verde claro = cumple filtros horarios, no autorización de vuelo. "
  ],
  "<p>Chargement des modèles indépendants…</p>": [
    "<p>Loading independent models…</p>",
    "<p>Cargando modelos independientes…</p>"
  ],
  "<div class=\"notice\">Comparaison indisponible : ": [
    "<div class=\"notice\">Comparison unavailable: ",
    "<div class=\"notice\">Comparación no disponible: "
  ],
  "<table class=\"hourly\"><thead><tr><th>Modèle</th><th>Vent</th><th>Raf.</th><th>Dir.</th></tr></thead><tbody>": [
    "<table class=\"hourly\"><thead><tr><th>Model</th><th>Wind</th><th>Gusts</th><th>Dir.</th></tr></thead><tbody>",
    "<table class=\"hourly\"><thead><tr><th>Modelo</th><th>Viento</th><th>Rachas</th><th>Dir.</th></tr></thead><tbody>"
  ],
  " Les tirets signalent une échéance indisponible.</div>": [
    " Dashes indicate unavailable forecast data.</div>",
    " Los guiones indican que no hay previsión disponible.</div>"
  ],
  "Analyse ": [
    "Analysing ",
    "Analizando "
  ],
  " terrains…": [
    " sites…",
    " zonas…"
  ],
  " terrains évalués": [
    " sites assessed",
    " zonas evaluadas"
  ],
  " indisponibles (": [
    " unavailable (",
    " no disponibles ("
  ],
  "Point ": [
    "Point ",
    "Punto "
  ],
  "<h3>Météo le long du parcours cross</h3><p>Active le tracé et clique sur la carte pour dessiner des points. Analyse météo ponctuelle, pas un routage de vol : ni thermiques historiques, ni trajectoire sûre, ni validation d’espaces aériens.</p><div class=\"actions\"><b>": [
    "<h3>Cross-country route weather</h3><p>Enable route drawing and click the map to add points. Point weather analysis, not flight routing: no historical thermals, safe trajectory or airspace clearance.</p><div class=\"actions\"><b>",
    "<h3>Meteorología a lo largo de la ruta</h3><p>Activa el trazado y pulsa el mapa para añadir puntos. Análisis meteorológico puntual, no navegación de vuelo: sin térmicas históricas, trayectoria segura ni validación del espacio aéreo.</p><div class=\"actions\"><b>"
  ],
  " points · ": [
    " points · ",
    " puntos · "
  ],
  " km à vol d’oiseau</b><button class=\"primary\" id=\"routeAnalyze\" ": [
    " km straight-line</b><button class=\"primary\" id=\"routeAnalyze\" ",
    " km en línea recta</b><button class=\"primary\" id=\"routeAnalyze\" "
  ],
  ">Analyser les points pour ": [
    ">Analyse points for ",
    ">Analizar puntos para "
  ],
  ">Retirer le dernier point</button><a href=\"https://berndgassner.de/thermix/\" target=\"_blank\" rel=\"noopener\">ThermiXC · thermiques historiques</a></div><div id=\"routeOutput\">": [
    ">Remove last point</button><a href=\"https://berndgassner.de/thermix/\" target=\"_blank\" rel=\"noopener\">ThermiXC · historical thermals</a></div><div id=\"routeOutput\">",
    ">Eliminar último punto</button><a href=\"https://berndgassner.de/thermix/\" target=\"_blank\" rel=\"noopener\">ThermiXC · térmicas históricas</a></div><div id=\"routeOutput\">"
  ],
  "<p>Chargement des prévisions aux points…</p>": [
    "<p>Loading forecasts at route points…</p>",
    "<p>Cargando previsiones en los puntos…</p>"
  ],
  "<table class=\"hourly\"><thead><tr><th>Point</th><th>Distance</th><th>Vent 10 m</th><th>Rafales</th><th>Vent 850 hPa</th><th>Couche limite</th><th>Pluie</th></tr></thead><tbody>": [
    "<table class=\"hourly\"><thead><tr><th>Point</th><th>Distance</th><th>10 m wind</th><th>Gusts</th><th>850 hPa wind</th><th>Boundary layer</th><th>Rain</th></tr></thead><tbody>",
    "<table class=\"hourly\"><thead><tr><th>Punto</th><th>Distancia</th><th>Viento a 10 m</th><th>Rachas</th><th>Viento a 850 hPa</th><th>Capa límite</th><th>Lluvia</th></tr></thead><tbody>"
  ],
  "</tbody></table><p>Couche limite modélisée : ne représente pas un plafond garanti. Le niveau 850 hPa peut être sous le relief ; vérifier les coupes, le relief, les NOTAM et chaque zone traversée.</p>": [
    "</tbody></table><p>Modelled boundary layer is not a guaranteed ceiling. The 850 hPa level may be below terrain; check cross-sections, terrain, NOTAMs and every area crossed.</p>",
    "</tbody></table><p>La capa límite modelizada no representa un techo garantizado. El nivel de 850 hPa puede estar por debajo del relieve; comprueba perfiles, relieve, NOTAM y cada zona atravesada.</p>"
  ],
  "<p class=\"notice\">Prévisions parcours indisponibles : ": [
    "<p class=\"notice\">Route forecasts unavailable: ",
    "<p class=\"notice\">Previsiones de ruta no disponibles: "
  ],
  "Départ : ": [
    "Start: ",
    "Origen: "
  ],
  "Recherche indisponible : ": [
    "Search unavailable: ",
    "Búsqueda no disponible: "
  ],
  " décollages correspondent aux filtres. ": [
    " takeoffs match the filters. ",
    " despegues cumplen los filtros. "
  ],
  "Calcul indisponible : ": [
    "Calculation unavailable: ",
    "Cálculo no disponible: "
  ],
  "Impossible de charger le catalogue : ": [
    "Unable to load catalogue: ",
    "No se pudo cargar el catálogo: "
  ],
  " en voiture": [
    " by car",
    " en coche"
  ],
  " km par la route": [
    " km by road",
    " km por carretera"
  ],
  " km à vol d’oiseau": [
    " km straight-line",
    " km en línea recta"
  ],
  "\" target=\"_blank\" rel=\"noopener\">Balise FFVL</a>": [
    "\" target=\"_blank\" rel=\"noopener\">FFVL weather station</a>",
    "\" target=\"_blank\" rel=\"noopener\">Estación FFVL</a>"
  ],
  "\" target=\"_blank\" rel=\"noopener\">Fiche FFVL</a><a href=\"https://www.spotair.mobi/spot/ffvl/": [
    "\" target=\"_blank\" rel=\"noopener\">FFVL site record</a><a href=\"https://www.spotair.mobi/spot/ffvl/",
    "\" target=\"_blank\" rel=\"noopener\">Ficha FFVL</a><a href=\"https://www.spotair.mobi/spot/ffvl/"
  ],
  "\" target=\"_blank\" rel=\"noopener\">Consulter la source</a></article>": [
    "\" target=\"_blank\" rel=\"noopener\">View source</a></article>",
    "\" target=\"_blank\" rel=\"noopener\">Consultar fuente</a></article>"
  ],
  "</div><section class=\"method\"><h3>Comment l’analyse fonctionne</h3><ul><li>Les terrains sont filtrés selon leur fonction parapente, région et altitude ; le masque conventionné est désactivé en marche et vol. La base FFVL n’est pas exhaustive pour les sommets sauvages.</li><li>Les périmètres routiers de l’IGN sont des zones estimées sur le réseau BD TOPO, hors trafic en temps réel ; l’inclusion est évaluée aux coordonnées FFVL du décollage, pas au parking. Le rayon géographique est calculé à vol d’oiseau. Aucune adresse favorite n’est enregistrée sur le serveur.</li><li>L’analyse nationale se fait par lots représentatifs des régions (48 terrains par défaut). Le nombre de terrains réellement évalués est affiché ; on peut continuer avec le lot suivant. Ce n’est pas une analyse exhaustive implicite.</li><li>Une heure est présélectionnée si les données requises sont disponibles et dans les seuils personnalisés : secteur de vent, vent et rafales, pluie, visibilité. Deux heures consécutives sont exigées. Les consignes locales ou l’absence de convention dégradent le résultat.</li><li>En marche et vol, les accès documentés et les candidats importés sont affichés, même sans convention FFVL. L’enneigement modélisé ne constitue pas une estimation du danger d’avalanche. Consulte le bulletin du massif et vérifie tout l’itinéraire. Un accès depuis le parking ne constitue pas un itinéraire complet depuis le bas.</li><li>En cross, rayonnement solaire et hauteur de couche limite sont de simples indices de convection, pas des estimations certifiées de thermiques, de plafonds ou de kilomètres de vol.</li><li>Les prévisions horaires sont des données de grille, non des mesures au décollage. L’accord multi-modèle est évalué sur demande ; les échéances lointaines demeurent incertaines. Aucun seuil ne garantit un vol sûr.</li><li>Les données météo sont issues d’Open-Meteo (CC BY 4.0). Le catalogue et les balises sont issus de la FFVL (Licence Ouverte 2.0). Fond de carte © contributeurs OpenStreetMap (ODbL).</li></ul></section>": [
    "</div><section class=\"method\"><h3>How the analysis works</h3><ul><li>Sites are filtered by paragliding use, region and altitude; the convention-only filter is disabled for hike & fly. The FFVL database is not exhaustive for wild summits.</li><li>IGN road areas are estimates on the BD TOPO network without live traffic; inclusion uses FFVL takeoff coordinates, not parking. Geographic radius is straight-line distance. No favourite address is saved on the server.</li><li>National analysis uses regionally representative batches (48 sites by default). The actual number assessed is shown; the next batch can be analysed. This does not imply exhaustive analysis.</li><li>An hour is shortlisted when required data are available and within custom thresholds: wind sector, mean wind and gusts, rain and visibility. Two consecutive hours are required. Local guidance or a missing agreement downgrades the result.</li><li>For hike & fly, documented approaches and imported candidates are displayed, including non-conventioned sites. Modelled snow depth is not an avalanche danger assessment. Consult the massif bulletin and check the whole route. A walk from the car park is not a complete approach from the valley.</li><li>For cross-country, solar radiation and boundary-layer height are only convection indicators, not certified estimates of thermals, ceilings or flight distances.</li><li>Hourly forecasts are gridded data, not takeoff measurements. Model agreement is assessed on demand; long-range forecasts remain uncertain. No threshold guarantees a safe flight.</li><li>Weather data are from Open-Meteo (CC BY 4.0). Catalogue and stations are from FFVL (Open Licence 2.0). Basemap © OpenStreetMap contributors (ODbL).</li></ul></section>",
    "</div><section class=\"method\"><h3>Cómo funciona el análisis</h3><ul><li>Los sitios se filtran por uso de parapente, región y altitud; el filtro de convenio se desactiva en hike & fly. La base FFVL no es exhaustiva para cimas sin equipar.</li><li>Los perímetros viales IGN son estimaciones sobre la red BD TOPO, sin tráfico en tiempo real; la inclusión usa las coordenadas FFVL del despegue, no del aparcamiento. El radio geográfico se calcula en línea recta. Ninguna dirección favorita se guarda en el servidor.</li><li>El análisis nacional se realiza por lotes representativos de las regiones (48 zonas por defecto). Se muestra el número real evaluado; se puede continuar con el siguiente lote. No implica un análisis exhaustivo.</li><li>Una hora se preselecciona si los datos requeridos están disponibles y dentro de los umbrales: sector de viento, viento y rachas, lluvia y visibilidad. Se exigen dos horas consecutivas. Las instrucciones locales o la ausencia de convenio degradan el resultado.</li><li>En hike & fly se muestran los accesos documentados y los puntos importados, incluso sin convenio FFVL. La nieve modelizada no estima el peligro de aludes. Consulta el boletín del macizo y comprueba todo el itinerario. El acceso desde el aparcamiento no es una ruta completa desde el valle.</li><li>En distancia, la radiación solar y la altura de la capa límite son solo indicadores de convección, no estimaciones certificadas de térmicas, techos o kilómetros de vuelo.</li><li>Las previsiones horarias son datos de malla, no mediciones en el despegue. El acuerdo multimodelo se evalúa bajo demanda; las previsiones lejanas siguen siendo inciertas. Ningún umbral garantiza un vuelo seguro.</li><li>Datos meteorológicos de Open-Meteo (CC BY 4.0). Catálogo y estaciones de FFVL (Licencia Abierta 2.0). Mapa base © colaboradores de OpenStreetMap (ODbL).</li></ul></section>"
  ],
  "Accueil": [
    "Home",
    "Inicio"
  ],
  "De la montagne à l’horizon.": [
    "From mountain to horizon.",
    "De la montaña al horizonte."
  ],
  "Choisis ta façon de voler et prépare ton prochain créneau.": [
    "Choose how you fly and plan your next window.",
    "Elige cómo volar y prepara tu próxima salida."
  ],
  "Choisir une activité": [
    "Choose an activity",
    "Elegir una actividad"
  ],
  "Le plaisir du vol local.": [
    "The joy of local flying.",
    "El placer del vuelo local."
  ],
  "Compare l’orientation du vent et l’aérologie des décollages.": [
    "Compare wind direction and local conditions at takeoffs.",
    "Compara la dirección del viento y la aerología de los despegues."
  ],
  "Explorer les sites": [
    "Explore sites",
    "Explorar sitios"
  ],
  "À pied vers le ciel.": [
    "On foot, into the sky.",
    "A pie hacia el cielo."
  ],
  "Découvre les sommets et les accès de vol-rando.": [
    "Discover summits and hike & fly approaches.",
    "Descubre cimas y accesos de hike & fly."
  ],
  "Explorer le vol-rando": [
    "Explore hike & fly",
    "Explorar hike & fly"
  ],
  "Plus loin, plus haut.": [
    "Further, higher.",
    "Más lejos, más alto."
  ],
  "Étudie les indices de convection et la météo le long d’un parcours.": [
    "Review convection indicators and weather along a route.",
    "Consulta los indicadores de convección y el tiempo a lo largo de una ruta."
  ],
  "Préparer un cross": [
    "Plan a cross-country flight",
    "Preparar un vuelo de distancia"
  ],
  "Outil de préparation uniquement. Aucun indicateur ne constitue une autorisation de vol.": [
    "Planning tool only. No indicator constitutes permission to fly.",
    "Solo para planificación. Ningún indicador constituye una autorización de vuelo."
  ],
  "Décollages de vol-rando": [
    "Hike & fly takeoffs",
    "Despegues de hike & fly"
  ],
  "Afficher les sites avec accès pédestre documenté, même sans convention FFVL. Les points importés sont des candidats non vérifiés.": [
    "Show sites with documented walking access, even without an FFVL convention. Imported points are unverified candidates.",
    "Mostrar sitios con acceso a pie documentado, incluso sin convenio FFVL. Los puntos importados son candidatos no verificados."
  ],
  "Carte Vols Rando Pyrénées ↗": [
    "Pyrenees hike & fly map ↗",
    "Mapa hike & fly Pirineos ↗"
  ],
  "Carte Marche et Vol JL ↗": [
    "JL hike & fly map ↗",
    "Mapa hike & fly JL ↗"
  ],
  "Importer KML / KMZ": [
    "Import KML / KMZ",
    "Importar KML / KMZ"
  ],
  "Retirer mes sites importés": [
    "Remove my imported sites",
    "Quitar mis sitios importados"
  ],
  "Importe un fichier de décollages depuis une carte dont tu es autorisé à utiliser les données. Le fichier reste dans ce navigateur.": [
    "Import a takeoff file from a map you are authorised to use. The file stays in this browser.",
    "Importa un archivo de despegues de un mapa que tienes autorización para utilizar. El archivo permanece en este navegador."
  ],
  "Carte Pyrénées intégrée : 209 coordonnées, 211 accès. Carte Marche et Vol JL : export en attente.": [
    "Pyrenees map integrated: 209 coordinates, 211 approaches. JL hike & fly map: export pending.",
    "Mapa de Pirineos integrado: 209 coordenadas, 211 accesos. Mapa hike & fly JL: exportación pendiente."
  ],
  "Import personnel": [
    "Personal import",
    "Importación personal"
  ],
  "Tous les sites": [
    "All sites",
    "Todos los sitios"
  ],
  "Mes sites importés": [
    "My imported sites",
    "Mis sitios importados"
  ],
  " importés (privés)": [
    " imported (private)",
    " importados (privados)"
  ],
  " points Vols Rando Pyrénées": [
    " Pyrenees hike & fly points",
    " puntos hike & fly Pirineos"
  ],
  "Vols Rando Pyrénées": [
    "Pyrenees hike & fly",
    "Hike & fly Pirineos"
  ],
  "points personnels importés.": [
    "personal points imported.",
    "puntos personales importados."
  ],
  "près d’un décollage FFVL (≤ 30 m, comparaison indicative).": [
    "near an FFVL takeoff (≤ 30 m, indicative comparison).",
    "cerca de un despegue FFVL (≤ 30 m, comparación orientativa)."
  ],
  "Import effectué localement.": [
    "Imported locally.",
    "Importación local realizada."
  ],
  "Import disponible pour cette session seulement.": [
    "Import available for this session only.",
    "Importación disponible solo en esta sesión."
  ],
  "Fichier trop volumineux (10 Mo maximum).": [
    "File too large (10 MB maximum).",
    "Archivo demasiado grande (10 MB máximo)."
  ],
  "Fichier KML invalide.": [
    "Invalid KML file.",
    "Archivo KML no válido."
  ],
  "Archive KMZ invalide ou non prise en charge.": [
    "Invalid or unsupported KMZ archive.",
    "Archivo KMZ no válido o no compatible."
  ],
  "Trop de points (5 000 maximum).": [
    "Too many points (5,000 maximum).",
    "Demasiados puntos (5.000 máximo)."
  ],
  "Aucun point nommé dans ce fichier.": [
    "No named points in this file.",
    "No hay puntos con nombre en este archivo."
  ],
  "Impossible de lire ce fichier.": [
    "Unable to read this file.",
    "No se puede leer este archivo."
  ],
  "Sites importés retirés.": [
    "Imported sites removed.",
    "Sitios importados eliminados."
  ],
  "Décollage candidat importé · non vérifié": [
    "Imported candidate takeoff · unverified",
    "Despegue candidato importado · no verificado"
  ],
  "Source externe non officielle. Vérifie l’accès, les restrictions, le secteur de vent, l’atterrissage et l’accord local avant toute décision de vol.": [
    "Unofficial external source. Check access, restrictions, wind sector, landing and local permission before any decision to fly.",
    "Fuente externa no oficial. Comprueba el acceso, las restricciones, la orientación del viento, el aterrizaje y el permiso local antes de decidir volar."
  ],
  "Fichier personnel : ": [
    "Personal file: ",
    "Archivo personal: "
  ],
  "Neige & risque d’avalanche": [
    "Snow & avalanche danger",
    "Nieve y peligro de aludes"
  ],
  "Risque d’avalanche non évalué": [
    "Avalanche danger not assessed",
    "Peligro de aludes no evaluado"
  ],
  "Météo à examiner": [
    "Weather to review",
    "Meteorología por revisar"
  ],
  "Consulte le bulletin du massif pour la date de ta sortie et vérifie l’exposition, l’altitude et la pente de tout l’itinéraire. La neige modélisée au décollage ne permet pas de déduire le danger d’avalanche. Une météo favorable ne valide pas l’accès.": [
    "Check the regional bulletin for your outing date and assess aspect, elevation and slope along the entire route. Modelled snow at takeoff does not establish avalanche danger. Favourable weather does not validate the approach.",
    "Consulta el boletín del macizo para la fecha de tu salida y comprueba la orientación, altitud y pendiente de todo el itinerario. La nieve modelizada en el despegue no determina el peligro de aludes. El buen tiempo no valida el acceso."
  ],
  "Vérifie le bulletin du massif, valable le jour choisi, et tout l’itinéraire pédestre.": [
    "Check the regional bulletin valid for your chosen day and assess the entire walking route.",
    "Consulta el boletín del macizo válido para el día elegido y comprueba todo el itinerario a pie."
  ],
  "Bivouak · carte des massifs": [
    "Bivouak · regional map",
    "Bivouak · mapa de macizos"
  ],
  "France · BERA Météo-France": [
    "France · Météo-France bulletin",
    "Francia · boletín Météo-France"
  ],
  "Suisse · SLF": [
    "Switzerland · SLF",
    "Suiza · SLF"
  ],
  "Espagne · AEMET": [
    "Spain · AEMET",
    "España · AEMET"
  ],
  "Carte externe": [
    "External map",
    "Mapa externo"
  ],
  "Carte de décollages partagée par son utilisateur. Coordonnées non intégrées ; export KML / KMZ nécessaire.": [
    "Takeoff map shared by its user. Coordinates not integrated; KML / KMZ export required.",
    "Mapa de despegues compartido por su usuario. Coordenadas no integradas; se necesita exportar KML / KMZ."
  ],
  "Bulletin externe": [
    "External bulletin",
    "Boletín externo"
  ],
  "Vérification du danger d’avalanche par massif et date. Aucun niveau n’est calculé dans Scout.": [
    "Check avalanche danger by region and date. Scout does not calculate a danger level.",
    "Comprueba el peligro de aludes por macizo y fecha. Scout no calcula un nivel de peligro."
  ],
  "Catalogue partagé avec autorisation : 209 coordonnées de décollage et 211 accès, non vérifiés. Calques thématiques dédupliqués.": [
    "Authorised shared catalogue: 209 takeoff coordinates and 211 approaches, unverified. Thematic layers deduplicated.",
    "Catálogo compartido con autorización: 209 coordenadas de despegue y 211 accesos, sin verificar. Capas temáticas deduplicadas."
  ],
  "Accès de vol-rando (source)": [
    "Hike & fly approaches (source)",
    "Accesos hike & fly (fuente)"
  ],
  "Orientation déclarée :": [
    "Declared wind sector:",
    "Orientación declarada:"
  ],
  "Dénivelé de marche :": [
    "Walking elevation gain:",
    "Desnivel de marcha:"
  ],
  "Rotation en voiture :": [
    "Car shuttle:",
    "Combinación de coches:"
  ],
  "Parking": [
    "Parking",
    "Aparcamiento"
  ],
  "Topo": [
    "Route description",
    "Descripción de ruta"
  ],
  "Pyrénées : 209 décollages candidats · Marche et Vol JL : 403 repères · Auvergne : 71 décollages et 62 atterrissages.": [
    "Pyrenees: 209 candidate takeoffs · JL hike & fly: 403 points · Auvergne: 71 takeoffs and 62 landings.",
    "Pirineos: 209 despegues candidatos · Hike & fly JL: 403 puntos · Auvernia: 71 despegues y 62 aterrizajes."
  ],
  " décollages candidats externes": [
    " external candidate takeoffs",
    " despegues candidatos externos"
  ],
  "Marche et Vol JL": [
    "JL hike & fly",
    "Hike & fly JL"
  ],
  "Parapente & delta Auvergne": [
    "Auvergne paragliding & hang gliding",
    "Parapente y ala delta Auvernia"
  ],
  "403 décollages candidats issus des calques de vol-rando. Les points mixtes delta et ULM non qualifiés sont exclus.": [
    "403 candidate takeoffs from hike & fly layers. Unclassified mixed hang gliding and microlight points are excluded.",
    "403 despegues candidatos de capas hike & fly. Se excluyen puntos mixtos de ala delta y ultraligeros sin clasificar."
  ],
  "71 décollages, 62 atterrissages, 29 balises et 23 webcams issus de la carte fournie ; données non vérifiées.": [
    "71 takeoffs, 62 landings, 29 weather stations and 23 webcams from the supplied map; unverified data.",
    "71 despegues, 62 aterrizajes, 29 estaciones meteorológicas y 23 webcams del mapa facilitado; datos sin verificar."
  ],
  "Retour aux sites": [
    "Back to sites",
    "Volver a sitios"
  ],
  "Décos proches": [
    "Nearby takeoffs",
    "Despegues cercanos"
  ],
  "Atterrissages": [
    "Landings",
    "Aterrizajes"
  ],
  "Atterrissage": [
    "Landing",
    "Aterrizaje"
  ],
  "Balises": [
    "Weather stations",
    "Estaciones"
  ],
  "Webcams": [
    "Webcams",
    "Webcams"
  ],
  "Thermiques": [
    "Thermals",
    "Térmicas"
  ],
  "Thermiques historiques": [
    "Historical thermal hotspots",
    "Térmicas históricas"
  ],
  "Importe un fichier KML/KMZ de hotspots dont tu peux utiliser les données. Ces repères historiques ne prédisent pas les ascendances du jour.": [
    "Import a KML/KMZ hotspot file that you are authorised to use. Historical points do not predict today's lift.",
    "Importa un archivo KML/KMZ de hotspots autorizado. Los puntos históricos no predicen las ascendencias del día."
  ],
  "Importer les hotspots": [
    "Import hotspots",
    "Importar hotspots"
  ],
  "Retirer mes hotspots": [
    "Remove my hotspots",
    "Quitar mis hotspots"
  ],
  "Aucune donnée thermique importée.": [
    "No thermal data imported.",
    "No hay datos térmicos importados."
  ],
  " hotspots historiques importés (privés).": [
    " historical hotspots imported (private).",
    " hotspots históricos importados (privados)."
  ],
  "Import des hotspots impossible.": [
    "Unable to import hotspots.",
    "No se pudieron importar los hotspots."
  ],
  "Hotspot historique, non prédictif": [
    "Historical hotspot, not a forecast",
    "Hotspot histórico, no predictivo"
  ],
  "Hotspot historique importé, pas une prévision de thermique.": [
    "Imported historical hotspot, not a thermal forecast.",
    "Hotspot histórico importado, no es una previsión de térmica."
  ],
  "Repère source Auvergne · état non vérifié": [
    "Auvergne source point · status unverified",
    "Punto de la fuente Auvernia · estado no verificado"
  ],
  "Ouvrir la source": [
    "Open source",
    "Abrir fuente"
  ],
  "Source externe non vérifiée": [
    "Unverified external source",
    "Fuente externa no verificada"
  ],
  "Accès GPS": [
    "GPS access",
    "Acceso GPS"
  ],
  "Météo": [
    "Weather",
    "Meteorología"
  ],
  "Vents & thermiques": [
    "Wind & thermals",
    "Viento y térmicas"
  ],
  "Topo & site": [
    "Route & site",
    "Ruta y sitio"
  ],
  "Vent autour du décollage": [
    "Wind around takeoff",
    "Viento alrededor del despegue"
  ],
  "Chargement du profil vertical…": [
    "Loading vertical profile…",
    "Cargando perfil vertical…"
  ],
  "Profil vertical indisponible.": [
    "Vertical profile unavailable.",
    "Perfil vertical no disponible."
  ],
  "Altitude estimée par le modèle : ": [
    "Model-estimated altitude: ",
    "Altitud estimada por el modelo: "
  ],
  "Niveaux de pression les plus proches au-dessous et au-dessus de l’altitude du déco. Les niveaux sous le relief peuvent être extrapolés ; ce ne sont pas des mesures locales.": [
    "Nearest pressure levels below and above launch elevation. Levels below terrain may be extrapolated; these are not local measurements.",
    "Niveles de presión más cercanos por debajo y por encima de la altitud del despegue. Los niveles bajo el relieve pueden estar extrapolados; no son mediciones locales."
  ],
  "Sous déco": [
    "Below takeoff",
    "Bajo despegue"
  ],
  "Déco · 10 m": [
    "Takeoff · 10 m",
    "Despegue · 10 m"
  ],
  "Au-dessus": [
    "Above",
    "Por encima"
  ],
  "Indices thermiques par heure": [
    "Hourly convection indicators",
    "Indicadores de convección por hora"
  ],
  "Rayonnement solaire, hauteur de couche limite (m au-dessus du sol) et CAPE. Indices de convection, pas un vario prédit ni une garantie de thermiques.": [
    "Solar radiation, boundary layer height (metres above ground) and CAPE. Convection indicators, not predicted climb rates or guaranteed thermals.",
    "Radiación solar, altura de capa límite (m sobre el suelo) y CAPE. Indicadores de convección, no son tasas de ascenso previstas ni garantizan térmicas."
  ],
  "Soleil W/m²": [
    "Sun W/m²",
    "Sol W/m²"
  ],
  "Couche limite m": [
    "Boundary layer m",
    "Capa límite m"
  ],
  "Temps de marche :": [
    "Walking time:",
    "Tiempo de marcha:"
  ],
  "Calque :": [
    "Layer:",
    "Capa:"
  ],
  "Ajouter un parking personnel": [
    "Add personal parking",
    "Añadir aparcamiento personal"
  ],
  "Atterrissages référencés proches": [
    "Nearby referenced landings",
    "Aterrizajes referenciados cercanos"
  ],
  "Aucun atterrissage référencé.": [
    "No referenced landing.",
    "No hay aterrizajes referenciados."
  ],
  "Aucun itinéraire pédestre fiable fourni par le réseau. Consulte le topo et n’utilise pas un tracé direct improvisé.": [
    "No reliable walking route returned by the network. Consult the topo; do not improvise a straight-line route.",
    "La red no ha devuelto una ruta a pie fiable. Consulta el topo; no improvises un trazado directo."
  ],
  "Aucun parking confirmé dans la source. Ajoute ton propre point GPS.": [
    "No confirmed parking in the source. Add your own GPS point.",
    "No hay aparcamiento confirmado en la fuente. Añade tu propio punto GPS."
  ],
  "Calcul de l’accès pédestre…": [
    "Calculating walking approach…",
    "Calculando acceso a pie…"
  ],
  "Calculer la marche": [
    "Calculate walking route",
    "Calcular ruta a pie"
  ],
  "Carte Auvergne · non vérifié": [
    "Auvergne map · unverified",
    "Mapa Auvernia · no verificado"
  ],
  "Choisir sur la carte": [
    "Pick on map",
    "Elegir en el mapa"
  ],
  "Clique sur le parking souhaité sur la carte.": [
    "Click the chosen parking point on the map.",
    "Pulsa el aparcamiento elegido en el mapa."
  ],
  "Enregistrer": [
    "Save",
    "Guardar"
  ],
  "Itinéraire IGN indicatif": [
    "Indicative IGN route",
    "Ruta IGN orientativa"
  ],
  "La proximité ne confirme pas l’association au décollage ni le droit d’atterrir.": [
    "Proximity does not confirm association with the takeoff or permission to land.",
    "La proximidad no confirma la asociación con el despegue ni el permiso de aterrizar."
  ],
  "Latitude, longitude": [
    "Latitude, longitude",
    "Latitud, longitud"
  ],
  "Le point de repère GPS du décollage :": [
    "Takeoff GPS reference point:",
    "Punto GPS de referencia del despegue:"
  ],
  "Parking Google Maps (source)": [
    "Google Maps parking (source)",
    "Aparcamiento Google Maps (fuente)"
  ],
  "Parking atterrissage": [
    "Landing parking",
    "Aparcamiento de aterrizaje"
  ],
  "Parking atterrissage personnel": [
    "Personal landing parking",
    "Aparcamiento personal de aterrizaje"
  ],
  "Parking départ randonnée": [
    "Hike start parking",
    "Aparcamiento de inicio de ruta"
  ],
  "Parking départ randonnée personnel": [
    "Personal hike start parking",
    "Aparcamiento personal de inicio de ruta"
  ],
  "Parkings & départ de randonnée": [
    "Parking & hike start",
    "Aparcamientos e inicio de ruta"
  ],
  "Préparer les accès": [
    "Plan access",
    "Preparar accesos"
  ],
  "Retirer ce parking": [
    "Remove this parking",
    "Quitar este aparcamiento"
  ],
  "Saisis une latitude et une longitude valides.": [
    "Enter a valid latitude and longitude.",
    "Introduce una latitud y longitud válidas."
  ],
  "Tracé réseau, pas un topo de montagne validé. Vérifie le relief, l’accès, les conditions et le risque d’avalanche.": [
    "Network route, not a validated mountain topo. Check terrain, access, conditions and avalanche danger.",
    "Ruta de red, no es un topo de montaña validado. Comprueba el relieve, el acceso, las condiciones y peligro de aludes."
  ],
  "Voir sur la carte": [
    "View on map",
    "Ver en el mapa"
  ],
  "Vérifie d’abord l’atterrissage, les accès routiers et le stationnement autorisé. Les coordonnées du terrain ne sont pas celles d’un parking.": [
    "Check the landing, road access and permitted parking first. Landing coordinates are not parking coordinates.",
    "Comprueba primero el aterrizaje, el acceso por carretera y el aparcamiento autorizado. Las coordenadas del terreno no son las de un aparcamiento."
  ],
  "À pied sur Google Maps": [
    "Walking in Google Maps",
    "A pie en Google Maps"
  ],
  "à vol d’oiseau": [
    "straight-line",
    "en línea recta"
  ],
  "Parking déclaré par la carte, usage à confirmer": [
    "Map-reported parking, purpose to confirm",
    "Aparcamiento declarado por el mapa, uso por confirmar"
  ],
  "Point personnel, non vérifié": [
    "Personal point, unverified",
    "Punto personal, no verificado"
  ],
  "Recherche des coordonnées GPS…": [
    "Looking up GPS coordinates…",
    "Buscando coordenadas GPS…"
  ],
  "Coordonnées du parking non confirmées.": [
    "Parking coordinates not confirmed.",
    "Coordenadas del aparcamiento no confirmadas."
  ],
  "<h4>Accès & terrains</h4>": [
    "<h4>Access & sites</h4>",
    "<h4>Acceso y zonas</h4>"
  ],
  "\" target=\"_blank\" rel=\"noopener\">Consulter la source</a>": [
    "\" target=\"_blank\" rel=\"noopener\">Consult source</a>",
    "\" target=\"_blank\" rel=\"noopener\">Consultar fuente</a>"
  ]
};

const supported = ['fr','en','es'];
let preferred = 'fr';
if (typeof window !== 'undefined') {
  try { preferred = localStorage.getItem('paraglidingscout-language') || 'fr'; } catch {}
  const query = new URLSearchParams(location.search).get('lang');
  if (supported.includes(query)) preferred = query;
}
export const language = supported.includes(preferred) ? preferred : 'fr';
export const locale = {fr:'fr-FR',en:'en-GB',es:'es-ES'}[language];
export function tr(message, lang=language) {
  if (lang==='fr' || typeof message!=='string') return message;
  const index = lang==='en'?0:lang==='es'?1:-1;
  if(index<0)return message;
  if(Object.hasOwn(messages,message))return messages[message][index];
  const clean=message.trim();
  if(!Object.hasOwn(messages,clean))return message;
  return message.replace(clean,messages[clean][index]);
}
export function translateReason(reason){return String(reason||'').split(' · ').map(s=>tr(s)).join(' · ')}
export function localizeDocument(doc=document){
  doc.documentElement.lang=language;
  const walker=doc.createTreeWalker(doc.documentElement,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const n=walker.currentNode;
    if(!['SCRIPT','STYLE'].includes(n.parentElement?.tagName))n.nodeValue=tr(n.nodeValue);
  }
  for(const el of doc.querySelectorAll('[title],[placeholder],[aria-label],meta[name="description"]'))for(const attr of ['title','placeholder','aria-label','content'])if(el.hasAttribute(attr))el.setAttribute(attr,tr(el.getAttribute(attr)));
  for(const button of doc.querySelectorAll('[data-language]')){
    const selected=button.dataset.language===language;
    button.setAttribute('aria-pressed',String(selected));
    button.classList.toggle('active',selected);
    button.onclick=()=>{
      try{localStorage.setItem('paraglidingscout-language',button.dataset.language)}catch{}
      if(!selected){const url=new URL(location.href);url.searchParams.set('lang',button.dataset.language);location.assign(url);}
    };
  }
}
