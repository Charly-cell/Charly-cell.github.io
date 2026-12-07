/* ============================================================
   PORTFOLIO : TOUT SE PARAMÈTRE ICI (aucun autre fichier à modifier)
   - Un champ vide ("" ou []) n'est pas affiché.
   - Un cas avec publie:false est caché.
   - Pour ajouter un cas : copier le bloc du modèle, le remplir, mettre publie:true.
   ============================================================ */
window.PORTFOLIO = {
  meta: {
    titre: "Charles-Henry Geoffroy | Chef de projet IA & No-Code",
    description: "Portfolio de cas d'usage IA et automatisation."
  },
  profil: {
    nom: "Charles-Henry Geoffroy",
    titre: "Chef de projet IA & No-Code",
    accroche: "8 ans en media & marketing",
    liens: [
      { label: "Mon profil LinkedIn", url: "https://www.linkedin.com/in/chgeoffroy" }
    ]
  },
  titres: {
    apropos: "À propos",
    cas: "Cas d'usage",
    labels: {
      probleme: "Problème",
      objectif: "Objectif",
      strategie: "Stratégie",
      execution: "Exécution",
      resultats: "Résultats chiffrés",
      enseignements: "Enseignements"
    }
  },
  /* Thème couleur : chaque outil appartient à une famille, la famille donne la couleur.
     clair / sombre = couleur du texte des balises en mode clair / mode sombre.
     fond = couleur profonde des visuels (identique dans les deux modes). */
  categories: {
    ia:       { nom: "Cerveau IA",         clair: "#6d28d9", sombre: "#c4b5fd", fond: "#5b21b6", fond2: "#a78bfa" },
    auto:     { nom: "Pilote automatique", clair: "#1d4ed8", sombre: "#93b4ff", fond: "#1e40af", fond2: "#60a5fa" },
    creation: { nom: "Atelier créa",       clair: "#c2410c", sombre: "#fdba74", fond: "#9a3412", fond2: "#fb923c" },
    data:     { nom: "Carburant data",     clair: "#047857", sombre: "#6ee7b7", fond: "#065f46", fond2: "#34d399" }
  },
  outils_categories: {
    "n8n": "auto", "Make": "auto", "Google Agenda": "auto", "YAMM": "auto",
    "Claude": "ia", "Claude Code": "ia", "API Gemini": "ia", "ElevenLabs": "ia",
    "Remotion": "creation", "Remotion (React/SVG)": "creation", "ffmpeg": "creation", "CapCut": "creation",
    "Flux RSS": "data", "Obsidian": "data", "Python": "data", "openpyxl": "data", "Google Sheets": "data", "Apollo": "data", "Streamlit": "data", "API LLM Mistral": "ia", "python-pptx": "creation", "pytest + GitHub Actions": "auto"
  },
  apropos: [
    "**8 ans de media et marketing** : pilotage de budgets et d'équipes en agence, du brief à la mesure des résultats.",
    "**Double compétence en média et en IA / no-code** : bootcamp Oreegami (400 h : IA générative, automatisation, API, no-code).",
    "**Je construis pour de vrai** : chaque cas ci-dessous est un système conçu avec Claude Code et utilisé sur un besoin réel.",
    "**Traducteur tech-métier** : mettre l'IA et l'automatisation au service des équipes métiers, avec des résultats mesurés."
  ],
  cas: [
    {
      publie: true,
      id: "newsletter-n8n",
      categorie: "auto",
      visuel: "",           // optionnel : chemin d'une image du dépôt (ex. "images/newsletter.png")
      titre: "Une newsletter rédigée en 3 secondes",
      resume: "Un outil lit un blog public, demande à une IA d'écrire un brouillon de newsletter, puis me le renvoie en un clic. Un humain relit avant l'envoi.",
      outils: ["n8n", "Flux RSS", "API Gemini", "Remotion", "ElevenLabs", "CapCut"],
      chiffre_cle: "3,3 secondes pour obtenir un brouillon (test réel du 21/10/2026)",
      probleme: "Une équipe formation suit chaque semaine l'actualité de l'IA et du no-code pour alimenter sa newsletter. Lire les sources une par une prend du temps, et la newsletter sort de façon irrégulière.",
      objectif: "Obtenir en un clic un brouillon utilisable : un objet, une introduction, une sélection d'articles avec leurs liens et une conclusion. Condition : un outil testé, refaisable avec des outils gratuits, et expliqué dans un cours pour débutants.",
      strategie: [
        "Un simple bouton pour lancer l'outil : suffisant pour la démonstration, et plus facile à comprendre pour un débutant.",
        "Une source publique (un flux RSS, c'est la liste des derniers articles d'un site) : aucun mot de passe à configurer.",
        "Seulement 5 articles et 4 informations par article : moins de bruit, et un outil qui reste lisible.",
        "La clé d'accès à l'IA est rangée dans un coffre de l'outil, pas dans le scénario : on peut partager le scénario sans rien divulguer.",
        "Un humain relit avant l'envoi : l'IA peut ajouter des détails absents de la source.",
        "On vérifie le texte avec des critères plutôt qu'en le comparant à un modèle : il change à chaque fois."
      ],
      execution: [
        "Cadrage du besoin et du public : une équipe formation, des débutants sur n8n (l'outil d'automatisation utilisé).",
        "Construction du scénario en 7 étapes : un bouton de départ, la lecture du flux d'articles, un tri sur 5 articles, le choix de 4 informations, le regroupement, l'appel à l'IA Gemini, puis la récupération du brouillon.",
        "Test réel et mesure du temps le 21/10/2026 : 3,3 secondes.",
        "Rédaction d'un cours en anglais, avec des défis pour s'auto-contrôler et un exemple de test.",
        "Problème corrigé : j'ai retiré du cours tout ce que je n'avais pas testé (conseils de dépannage, durées, installation sur ordinateur).",
        "Vidéo d'1 min 35 en animation (8 scènes, voix off, sous-titres anglais), après avoir vérifié qu'aucune clé ni adresse e-mail n'apparaît à l'image."
      ],
      resultats: {
        note: "Données au 22/10/2026",
        mesures: [
          { label: "Temps pour générer le brouillon (test du 21/10/2026)", valeur: "3,3 s" },
          { label: "Étapes du scénario", valeur: "7" },
          { label: "Articles lus à chaque lancement", valeur: "5" },
          { label: "Informations gardées par article", valeur: "4" },
          { label: "Coût des outils (essai gratuit n8n, clé Gemini gratuite)", valeur: "0 €" },
          { label: "Durée de la vidéo", valeur: "1 min 35" },
          { label: "Gain de temps par newsletter", valeur: "" }
        ]
      },
      enseignements: [
        "J'avais prévu dans le cours des conseils de dépannage et des durées sans les avoir testés. Je les ai retirés : je ne documente que ce que j'ai vraiment fait tourner.",
        "Je n'ai pas mesuré le temps gagné, donc je ne l'affiche pas : un chiffre estimé n'est pas une preuve.",
        "Une IA peut ajouter des détails qui ne sont pas dans la source : chaque affirmation du brouillon doit être vérifiée.",
        "Un résultat qui change à chaque lancement se contrôle avec des critères, pas en le comparant à un texte attendu."
      ]
    },
    {
      publie: true,
      id: "cadrage-cas-pratique",
      categorie: "creation",
      visuel: "",
      titre: "Un contenu IA cadré en 1 jour, sans chiffre inventé",
      resume: "Préparer en une journée une vidéo, un article et deux posts sur un même sujet, avec une règle simple : aucun chiffre sans source.",
      outils: ["Claude", "Obsidian", "Remotion (React/SVG)", "ffmpeg", "Make", "Google Agenda"],
      chiffre_cle: "35 décisions validées en 1 jour, 0 chiffre sans source retenu",
      probleme: "Sujet imposé : pourquoi tant de projets IA restent bloqués au stade du test. Il fallait livrer trois contenus cohérents entre eux (une vidéo de 60 à 90 secondes, le plan d'un article, 2 posts). Et sur ce sujet, beaucoup de chiffres circulent sans source fiable.",
      objectif: "Une vidéo verticale de 90 secondes maximum, un plan d'article et 2 idées de posts, tous alignés. Condition : chaque chiffre affiché renvoie à une source datée, listée dans un document de sources.",
      strategie: [
        "Un angle mixte : une accroche (« ce n'est pas la technique qui bloque ») puis une preuve avec un cas avant/après. Cela relie le constat à du concret.",
        "Un seul document de sources, avec le lien, la date et la taille de l'échantillon. Aucun chiffre n'entre dans le script sans y figurer.",
        "Le gain d'environ 50 % est présenté comme « exemple illustratif », pas comme une mesure : l'hypothèse reste visible.",
        "Format vertical, voix off sur des visuels créés par code (données fictives indiquées comme telles). Seule l'accroche est filmée, pour tenir le délai.",
        "Une seule ressource à télécharger, identique dans la vidéo, le post et l'article, pour rester cohérent."
      ],
      execution: [
        "Lecture du brief, puis tri des chiffres : 6 gardés avec leur source, 2 écartés (un sans source, une étude contestée).",
        "Première version du cadrage : angle, format carré, mélange de face caméra et de voix off.",
        "Problème corrigé : cette première version citait un « 80 % » sans source et un « 50 % mesuré ». Les deux ont été retirés ou requalifiés avant d'écrire le script.",
        "Quatrième version du script : 8 séquences, 187 mots, entre 1 min 13 et 1 min 24, présentées en deux colonnes (ce qui est dit / ce qui est affiché).",
        "Cadrage révisé : format vertical au lieu de carré, voix off au lieu du mélange. Les versions remplacées sont archivées.",
        "Planning daté : tournage de l'accroche, nettoyage du son, storyboard à valider, création de la vidéo, contrôle, envoi."
      ],
      resultats: {
        note: "Données au 23/10/2026",
        mesures: [
          { label: "Décisions de cadrage validées", valeur: "35" },
          { label: "Chiffres externes gardés avec leur source", valeur: "6" },
          { label: "Chiffres écartés faute de source fiable", valeur: "2" },
          { label: "Script final : séquences / mots", valeur: "8 / 187" },
          { label: "Durée visée de la vidéo", valeur: "1:13 à 1:24 (max 90 s)" },
          { label: "Versions du cadrage archivées", valeur: "3" },
          { label: "Séances de travail planifiées", valeur: "9" }
        ]
      },
      enseignements: [
        "Erreur : un chiffre sans source (« 80 % ») avait été gardé dans le premier cadrage. Leçon : vérifier la source avant d'écrire, pas après.",
        "Erreur : une hypothèse (« 50 % ») était présentée comme une mesure. Leçon : dire dès la première version ce qui est une hypothèse et ce qui est mesuré.",
        "Erreur : le planning attribuait à tort la création des visuels à l'humain. Leçon : écrire qui fait quoi dans le plan.",
        "Archiver chaque version remplacée a permis de retrouver l'origine des corrections."
      ]
    },
    {
      publie: true,
      id: "pcabuilder",
      categorie: "ia",
      visuel: "",
      titre: "Un assistant IA qui fiabilise le bilan de campagne pub",
      resume: "Un prototype qui rassemble les rapports des équipes média, vérifie les chiffres et pré-remplit le bilan envoyé au client.",
      outils: ["Python", "Streamlit", "API LLM Mistral", "python-pptx", "openpyxl", "pytest + GitHub Actions"],
      chiffre_cle: "97 % des chiffres identiques au vrai bilan final de la campagne testée",
      probleme: "À la fin d'une campagne, le bilan est recopié à la main depuis plusieurs fichiers Excel vers un PowerPoint. Résultat : des erreurs d'addition, des données oubliées, des écarts découverts trop tard et des commentaires écrits dans l'urgence.",
      objectif: "Obtenir un bilan pré-rempli et contrôlé, sans aucune valeur inventée. Condition : au moins 90 % des chiffres identiques au vrai bilan final, ou avec un écart expliqué.",
      strategie: [
        "Les calculs sont faits par le programme, jamais par l'IA. L'IA lit les fichiers et rédige les commentaires : un chiffre faux devant le client n'est pas acceptable.",
        "L'IA n'écrit que des emplacements (par exemple {{social.ctr}}), remplacés ensuite par les valeurs calculées : elle ne peut pas inventer de chiffre.",
        "Chaque valeur garde son origine (fichier, onglet, ligne, colonne) : l'utilisateur la vérifie en un clic.",
        "Une donnée manquante reste marquée « À fournir », jamais remplacée par zéro : l'écart reste visible.",
        "Les règles de format des données sont fixées avant d'écrire le code : 4 morceaux du projet ont pu être développés en parallèle sans conflit."
      ],
      execution: [
        "Cadrage : carte du processus actuel, 5 idées d'IA notées, concept retenu (pré-remplir, contrôler, rédiger).",
        "Socle commun : modèle de données, garde-fous, vérifications automatiques, tests sur 3 campagnes fictives.",
        "Ma partie : calcul des indicateurs, contrôles de cohérence, export PowerPoint, rapport de conformité.",
        "Problème rencontré : le taux de visionnage complet d'une vidéo sortait à 9,5 % au lieu de 69 % dans la source. Cause : la source mélangeait deux façons de calculer. J'ai gardé une seule méthode, affichée en note, et l'écart est signalé comme expliqué.",
        "Mise en ligne de la démo, puis 2 relectures complètes du parcours avant de figer le code."
      ],
      resultats: {
        note: "Données au 03/12/2026",
        mesures: [
          { label: "Chiffres identiques au vrai bilan final (campagne de référence)", valeur: "97 % (87,3 % avant corrections)" },
          { label: "Tests automatiques réussis", valeur: "527" },
          { label: "Types de fichiers lus automatiquement", valeur: "15" },
          { label: "Vérifications automatiques à chaque modification", valeur: "15" },
          { label: "Campagnes fictives traitées sans code spécifique", valeur: "3" }
        ]
      },
      enseignements: [
        "Erreur : un mot de passe mal saisi (celui d'un autre service à la place de la clé de l'IA) a bloqué l'outil en ligne. Leçon : tester chaque clé dès la mise en ligne et prévoir un mode démo sans IA.",
        "Erreur : une page de validation enregistrait les textes avec le mauvais statut, donc l'export n'aurait rien écrit. Leçon : tester le parcours complet jusqu'au fichier final, pas seulement chaque morceau.",
        "Un écart de chiffre n'est pas forcément un bug : il faut d'abord comprendre comment l'indicateur est défini avant de corriger le code."
      ]
    }
  ]
};
