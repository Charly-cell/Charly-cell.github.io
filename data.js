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
      { label: "LinkedIn", url: "https://www.linkedin.com/in/chgeoffroy" },
      { label: "GitHub", url: "https://github.com/Charly-cell" }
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
    "**Reconversion en chef de projet IA & no-code** : bootcamp Oreegami (400 h : IA générative, automatisation, API, no-code).",
    "**Je construis pour de vrai** : chaque cas ci-dessous est un système conçu avec Claude Code et utilisé sur un besoin réel.",
    "**Traducteur tech-métier** : mettre l'IA et l'automatisation au service des équipes métiers, avec des résultats mesurés."
  ],
  cas: [
    {
      publie: true,
      id: "newsletter-n8n",
      categorie: "auto",
      visuel: "",           // optionnel : chemin d'une image du dépôt (ex. "images/newsletter.png")
      titre: "La newsletter qui s'écrit en 3,3 secondes",
      resume: "Un workflow n8n lit un blog public, demande à une IA de rédiger un brouillon de newsletter et le renvoie en un clic, pour une relecture humaine.",
      outils: ["n8n", "Flux RSS", "API Gemini", "Remotion", "ElevenLabs", "CapCut"],
      chiffre_cle: "3,3 s pour générer un brouillon (run mesuré le 21/10/2026)",
      probleme: "Une équipe formation suit chaque semaine l'actualité IA et no-code pour sa newsletter. Lire les sources une par une prend du temps. La newsletter sort de façon irrégulière.",
      objectif: "Produire en un clic un brouillon exploitable (objet, introduction, sélection avec liens, conclusion). Critère : workflow testé, reproductible avec des outils gratuits, et accompagné d'un cours pour débutants.",
      strategie: [
        "Déclencheur manuel : suffisant pour la démo et plus simple pour un débutant.",
        "Flux RSS public : aucune authentification à configurer.",
        "Limiter l'entrée à 5 articles et 4 champs : réduit le bruit et garde le workflow lisible.",
        "Clé API stockée dans un credential, pas dans le workflow : le JSON exporté se partage sans fuite.",
        "Relecture humaine avant envoi : l'IA peut ajouter des détails absents de la source.",
        "Critères de contrôle plutôt qu'un texte à copier : le résultat change à chaque exécution."
      ],
      execution: [
        "Cadrage du cas d'usage et du public : une équipe formation, des débutants sur n8n.",
        "Construction du workflow en 7 nœuds : déclencheur manuel, lecture du flux RSS, filtre sur 5 articles, sélection de 4 champs, regroupement, appel à Gemini via API, extraction du brouillon.",
        "Test réel et mesure du temps de génération le 21/10/2026 : 3,3 s.",
        "Rédaction du cours en anglais, avec une section de défis d'auto-contrôle et un exemple de test.",
        "Obstacle corrigé : retrait du cours de tout ce qui n'avait pas été testé (lignes de dépannage, durées, installation locale).",
        "Vidéo de 1 min 35 en motion design (8 scènes, voix off, sous-titres anglais), après vérification qu'aucune clé ni e-mail n'apparaît à l'image."
      ],
      resultats: {
        note: "Données au 22/10/2026",
        mesures: [
          { label: "Temps de génération du brouillon (run du 21/10/2026)", valeur: "3,3 s" },
          { label: "Nœuds du workflow", valeur: "7" },
          { label: "Articles lus par exécution", valeur: "5" },
          { label: "Champs conservés par article", valeur: "4" },
          { label: "Coût des outils (essai n8n gratuit, clé Gemini gratuite)", valeur: "0 €" },
          { label: "Durée de la vidéo", valeur: "1 min 35" },
          { label: "Gain de temps par newsletter", valeur: "" }
        ]
      },
      enseignements: [
        "J'avais prévu des lignes de dépannage et des durées dans le cours sans les avoir testées. Je les ai retirées : ne documenter que ce qui a été exécuté.",
        "Le gain de temps n'a pas été mesuré, je ne l'affiche donc pas : un chiffre estimé n'est pas une preuve.",
        "Une IA peut ajouter des détails absents de la source : chaque affirmation du brouillon doit être vérifiée.",
        "Un résultat qui change à chaque run se vérifie avec des critères, pas par comparaison à un texte attendu."
      ]
    },
    {
      publie: true,
      id: "cadrage-cas-pratique",
      categorie: "creation",
    visuel: "",
    titre: "Un contenu IA cadré en 1 jour, zéro chiffre sans source",
      resume: "Cadrage d'un contenu IA multi-formats (clip, article, posts) avec une règle : aucun chiffre non sourcé.",
      outils: ["Claude", "Obsidian", "Remotion (React/SVG)", "ffmpeg", "Make", "Google Agenda"],
      chiffre_cle: "35 décisions validées en 1 jour, 0 chiffre non sourcé retenu",
      probleme: "Un sujet imposé : pourquoi les projets IA restent bloqués au stade du pilote. Trois livrables à tenir (clip 60-90 s, plan d'article, 2 posts) avec des contenus cohérents entre eux. Les chiffres sur le sujet circulent sans source fiable.",
      objectif: "Un clip vertical de 90 s maximum, un plan d'article et 2 idées de posts, tous alignés. Critère : chaque chiffre affiché renvoie à une source datée de la fiche sources.",
      strategie: [
        "Angle hybride : accroche « ce n'est pas la technique », preuve par un cas avant/après. Il relie le diagnostic à une preuve concrète.",
        "Une fiche sources unique, avec URL, date et échantillon. Aucun chiffre ne passe dans le script sans y figurer.",
        "Le gain de ~50 % est affiché « exemple illustratif », pas comme une mesure. L'hypothèse reste visible.",
        "Format 9:16, voix off sur visuels codés (données fictives étiquetées). Seul le hook est filmé, pour tenir le délai.",
        "Une seule ressource à télécharger, identique dans la vidéo, le post et l'article, pour garder la cohérence."
      ],
      execution: [
        "Lecture du brief, puis tri des chiffres : 6 retenus et sourcés, 2 écartés (un chiffre sans source, une étude contestée).",
        "Cadrage v1 : angle, format 1:1, mix face caméra et voix off.",
        "Obstacle corrigé : la v1 citait un « 80 % » sans source et un « 50 % mesuré ». Les deux ont été retirés ou requalifiés avant d'écrire le script.",
        "Script v4 : 8 segments, 187 mots, 1:13 à 1:24, en tableau à 2 colonnes (dit / à l'écran).",
        "Cadrage révisé : 9:16 au lieu de 1:1, voix off au lieu du mix. Les versions remplacées sont archivées.",
        "Plan de production daté : tournage du hook, nettoyage audio, storyboard à valider, génération du MP4, contrôle et envoi."
      ],
      resultats: {
        note: "Données au 23/10/2026",
        mesures: [
          { label: "Décisions de cadrage validées", valeur: "35" },
          { label: "Chiffres externes sourcés (fiche sources)", valeur: "6" },
          { label: "Chiffres écartés faute de source fiable", valeur: "2" },
          { label: "Script v4 : segments / mots", valeur: "8 / 187" },
          { label: "Durée visée du clip", valeur: "1:13 à 1:24 (max 90 s)" },
          { label: "Versions de cadrage archivées", valeur: "3" },
          { label: "Sessions de travail planifiées", valeur: "9" }
        ]
      },
      enseignements: [
        "Erreur : un chiffre sans source (« 80 % ») avait été retenu dans le premier cadrage. Leçon : vérifier la source avant d'écrire, pas après.",
        "Erreur : une hypothèse (« 50 % ») était présentée comme mesurée. Leçon : étiqueter hypothèse et mesure dès la première version.",
        "Erreur : le planning attribuait à tort le codage des visuels à l'humain. Leçon : écrire qui fait quoi dans le plan.",
        "Archiver chaque version remplacée a permis de retracer les corrections."
      ]
    },
    {
      publie: true,
      id: "pcabuilder",
      categorie: "ia",
      visuel: "",
      titre: "Un copilote IA qui fiabilise le bilan de campagne : 97 % de chiffres justes",
      resume: "Prototype IA qui consolide les reportings des experts média, contrôle les chiffres et pré-remplit le bilan client.",
      outils: ["Python", "Streamlit", "API LLM Mistral", "python-pptx", "openpyxl", "pytest + GitHub Actions"],
      chiffre_cle: "97 % des chiffres conformes au bilan final réel de la campagne de référence",
      probleme: "Le bilan de fin de campagne est recopié à la main depuis des Excel vers un PowerPoint. Résultat : erreurs d'agrégation, données oubliées, écarts vus trop tard, commentaires écrits dans l'urgence.",
      objectif: "Produire un bilan pré-rempli et contrôlé, sans aucune valeur inventée. Critère : au moins 90 % des chiffres identiques au bilan final réel, ou avec un écart expliqué.",
      strategie: [
        "Calcul déterministe par le code, IA réservée à la lecture et à la rédaction : un chiffre faux devant le client n'est pas acceptable.",
        "L'IA n'écrit que des jetons ({{social.ctr}}), remplacés ensuite par les valeurs calculées : aucun chiffre halluciné possible.",
        "Chaque valeur garde sa source (fichier, onglet, ligne, colonne) : l'utilisateur vérifie en un clic.",
        "Une donnée manquante reste « À fournir », jamais zéro : l'écart reste visible.",
        "Des contrats de données posés avant le code : 4 lots développés en parallèle sans conflit."
      ],
      execution: [
        "Cadrage : carte du processus, 5 idées IA notées, concept validé (pré-remplir, contrôler, rédiger).",
        "Lot de contrats : modèle de données, garde-fous, CI, tests sur 3 campagnes fictives.",
        "Mon lot : calcul des KPI, contrôles de cohérence, export PowerPoint, rapport de conformité.",
        "Obstacle : le taux de complétion vidéo sortait à 9,5 % contre 69 % dans la source. Analyse : la source mélangeait deux bases de calcul. Base unique retenue, affichée en note, écart signalé comme expliqué.",
        "Déploiement de la démo en ligne, puis 2 passes de revue du parcours complet avant le gel du code."
      ],
      resultats: {
        note: "Données au 03/12/2026",
        mesures: [
          { label: "Conformité au bilan final réel (campagne de référence)", valeur: "97 % (87,3 % avant correctifs)" },
          { label: "Tests automatiques au vert", valeur: "527" },
          { label: "Formats de fichiers lus automatiquement", valeur: "15" },
          { label: "Contrôles automatiques après chaque dépôt", valeur: "15" },
          { label: "Campagnes fictives consolidées sans code spécifique", valeur: "3" }
        ]
      },
      enseignements: [
        "Erreur : un secret mal saisi (un jeton d'un autre service à la place de la clé du LLM) a provoqué une erreur 401 en ligne. Leçon : tester chaque secret au déploiement et prévoir un mode démo sans IA.",
        "Erreur : une page de validation enregistrait les textes avec le mauvais statut, donc l'export n'aurait rien écrit. Leçon : tester le parcours complet jusqu'au fichier final, pas seulement chaque module.",
        "Un écart de chiffre n'est pas forcément un bug : remonter à la définition du KPI avant de corriger le code."
      ]
    }
  ]
};
