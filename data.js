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
    titre: "Product Builder IA · Chef de projet IA & No-Code",
    accroche: "",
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
    "Remotion": "creation", "ffmpeg": "creation", "CapCut": "creation",
    "Flux RSS": "data", "Obsidian": "data", "Python": "data", "openpyxl": "data", "Google Sheets": "data", "Apollo": "data", "Streamlit": "data", "API LLM Mistral": "ia", "python-pptx": "creation", "pytest + GitHub Actions": "auto", "Node.js": "data", "Airtable": "data", "Clerk": "auto", "Google Gemini": "ia", "Render": "auto"
  },
  apropos: [
    "**8 ans de media et marketing** : pilotage de budgets et d'équipes en agence, du brief à la mesure des résultats.",
    "**Double compétence en média et en IA / no-code** : bootcamp Oreegami (400 h : IA générative, automatisation, API, no-code).",
    "**Je construis pour de vrai** : chaque cas ci-dessous est un projet construit et testé avec Claude Code, chiffres à l'appui.",
    "**Traducteur tech-métier** : mettre l'IA et l'automatisation au service des équipes métiers."
  ],
  cas: [
    {
      publie: true,
      id: "kairos",
      categorie: "auto",
      visuel: "images/kairos.png",           // optionnel : chemin d'une image du dépôt (ex. "images/kairos.png")
      titre: "Transformer la veille Tech & IA en posts LinkedIn publiés",
      resume: "Une application web qui trie les actualités Tech & IA, conseille le bon moment pour publier et rédige le post LinkedIn avec l'IA.",
      outils: ["Node.js", "Airtable", "Make", "Clerk", "Google Gemini", "Render"],
      chiffre_cle: "23 jours entre le premier jour de code et la 1re publication LinkedIn réelle",
      probleme: "Suivre l'actualité Tech & IA prend du temps. Choisir quoi publier, sous quel angle et quand en prend encore plus. Résultat : les posts sortent quand le sujet est déjà saturé.",
      objectif: "Passer d'une actualité à un post LinkedIn publié, depuis une seule application. Critère de réussite : une vraie publication sur LinkedIn, faite depuis l'application en ligne.",
      strategie: [
        "Un code sans bibliothèques externes (Node.js, 0 dépendance) : moins de maintenance, et un démarrage immédiat sur un hébergeur gratuit.",
        "Airtable comme base de données : comptes, brouillons, actualités et erreurs. L'équipe lit et corrige sans toucher au code.",
        "La collecte des articles confiée à un scénario Make : l'application n'a plus qu'à lire la table des actualités.",
        "Un service de comptes tout fait (Clerk) : l'application ne stocke aucun mot de passe.",
        "LinkedIn seul en V1 : un seul réseau à faire marcher avant d'en ajouter d'autres.",
        "Gemini pour rédiger, avec un modèle de secours et un quota par utilisateur : la rédaction reste disponible quand le premier modèle est saturé."
      ],
      execution: [
        "29/10 : première version. Fil d'actualités, score de priorité, brouillon de post.",
        "19/11 : test avec un utilisateur, puis corrections livrées le lendemain.",
        "20/11 : 6 lots livrés dans la journée. Rédaction, aperçu LinkedIn, brouillons, connexion à LinkedIn, publication réelle, historique.",
        "26-27/11 : assistant de réglages en 5 étapes, conditions d'utilisation, export et suppression du compte, rédaction et visuels avec Gemini.",
        "30/11 : table d'erreurs dans Airtable, avec alerte par email sur les erreurs critiques.",
        "Obstacle : le 30/11, une colonne retirée de la table des actualités bloquait tout le fil. Correction : une colonne manquante est maintenant ignorée et signalée."
      ],
      resultats: {
        note: "Données au 09/12/2026",
        mesures: [
          { label: "avant la 1re publication LinkedIn réelle", valeur: "23 jours" },
          { label: "coût d'hébergement (offre gratuite)", valeur: "0 €" },
          { label: "lots livrés en une journée (20/11)", valeur: "6" }
        ]
      },
      enseignements: [
        "Une erreur silencieuse coûte cher : le fil d'actualités est resté vide plusieurs jours sans alerte. La table d'erreurs a révélé une vraie panne dès sa mise en ligne.",
        "Un service gratuit peut marcher chez soi et échouer en ligne : la traduction gratuite était refusée depuis l'hébergeur. Elle passe maintenant par Gemini.",
        "Deux outils qui créent la même fiche donnent des doublons : l'application et Make créaient chacun une fiche à l'inscription. L'application fusionne désormais les doublons à chaque lecture."
      ]
    },
    {
      publie: true,
      id: "cadrage-cas-pratique",
      categorie: "creation",
      visuel: "",
      titre: "Un contenu IA cadré en 1 jour, sans chiffre inventé",
      resume: "Préparer en une journée une vidéo, un article et deux posts sur un même sujet, avec une règle simple : aucun chiffre sans source.",
      outils: ["Claude", "Obsidian", "Remotion", "ffmpeg", "Make", "Google Agenda"],
      chiffre_cle: "35 décisions validées en 1 jour, 0 chiffre sans source retenu",
      probleme: "Sujet imposé : pourquoi tant de projets IA restent bloqués au stade du test. Il fallait livrer trois contenus cohérents entre eux (une vidéo de 60 à 90 secondes, le plan d'un article, 2 posts). Et sur ce sujet, beaucoup de chiffres circulent sans source fiable.",
      objectif: "Une vidéo verticale de 90 secondes maximum, un plan d'article et 2 idées de posts, tous alignés. Condition : chaque chiffre affiché renvoie à une source datée, listée dans un document de sources.",
      strategie: [
        "Un angle mixte : une accroche (« ce n'est pas la technique qui bloque ») puis une preuve avec un cas avant/après.",
        "Un seul document de sources, avec le lien, la date et la taille de l'échantillon. Aucun chiffre n'entre dans le script sans y figurer.",
        "Tout gain illustratif est présenté comme un exemple, jamais comme une mesure : l'hypothèse reste visible.",
        "Format vertical, voix off sur des visuels créés par code. Seule l'accroche est filmée, pour tenir le délai.",
        "Une seule ressource à télécharger, identique dans la vidéo, le post et l'article, pour rester cohérent."
      ],
      execution: [
        "Lecture du brief, puis tri des chiffres : 6 gardés avec leur source, 2 écartés (un sans source, une étude contestée).",
        "Premier cadrage, puis révision : format vertical, voix off. Les versions remplacées sont archivées.",
        "Script en 8 séquences et 187 mots (1 min 13 à 1 min 24), présenté en deux colonnes : ce qui est dit, ce qui est affiché.",
        "Planning daté : tournage de l'accroche, nettoyage du son, storyboard à valider, création de la vidéo, contrôle, envoi."
      ],
      resultats: {
        note: "Données au 23/10/2026",
        mesures: [
          { label: "décisions validées en 1 jour", valeur: "35" },
          { label: "chiffres gardés, tous sourcés", valeur: "6" },
          { label: "chiffres écartés, source douteuse", valeur: "2" }
        ]
      },
      enseignements: [
        "Vérifier la source d'un chiffre avant de l'écrire, pas après.",
        "Dire dès la première version ce qui est une hypothèse et ce qui est mesuré.",
        "Écrire dans le plan qui fait quoi, entre l'humain et l'IA.",
        "Archiver chaque version remplacée permet de retrouver l'origine des décisions."
      ]
    },
    {
      publie: true,
      id: "pcabuilder",
      categorie: "ia",
      visuel: "",
      titre: "Un assistant IA qui fiabilise le bilan de campagne pub",
      resume: "Un prototype qui rassemble les rapports des équipes média, vérifie les chiffres et pré-remplit le bilan du client.",
      outils: ["Python", "Streamlit", "API LLM Mistral", "python-pptx", "openpyxl", "pytest + GitHub Actions"],
      chiffre_cle: "97 % des chiffres identiques au vrai bilan final de la campagne testée",
      probleme: "À la fin d'une campagne, le bilan est recopié à la main depuis plusieurs fichiers Excel vers un PowerPoint. Résultat : des erreurs d'addition, des données oubliées, des écarts découverts trop tard et des commentaires écrits dans l'urgence.",
      objectif: "Obtenir un bilan pré-rempli et contrôlé, sans aucune valeur inventée. Condition : au moins 90 % des chiffres identiques au vrai bilan final, ou avec un écart expliqué.",
      strategie: [
        "Les calculs sont faits par le programme, jamais par l'IA. L'IA lit les fichiers et rédige les commentaires : un chiffre faux devant le client n'est pas acceptable.",
        "L'IA n'écrit que des emplacements (par exemple {{social.ctr}}), remplacés ensuite par les valeurs calculées : elle ne peut pas inventer de chiffre.",
        "Chaque valeur garde son origine (fichier, onglet, ligne, colonne) : l'utilisateur la vérifie en un clic.",
        "Une donnée manquante reste marquée « À fournir », jamais remplacée par zéro : l'écart reste visible."
      ],
      execution: [
        "Cadrage : carte du processus actuel, 5 idées d'IA notées, concept retenu (pré-remplir, contrôler, rédiger).",
        "Socle commun : modèle de données, garde-fous, vérifications automatiques, tests sur 3 campagnes fictives.",
        "Ma partie : calcul des indicateurs, contrôles de cohérence, export PowerPoint, rapport de conformité.",
        "Un écart expliqué : le taux de visionnage complet d'une vidéo sortait à 9,5 % au lieu de 69 % dans la source, car la source mélangeait deux façons de calculer. Une seule méthode est gardée et affichée en note.",
        "Mise en ligne de la démo, puis 2 relectures complètes du parcours avant de figer le code."
      ],
      resultats: {
        note: "Données au 03/12/2026",
        mesures: [
          { label: "des chiffres identiques au bilan final", valeur: "97 %" },
          { label: "tests automatiques réussis", valeur: "527" },
          { label: "campagnes fictives traitées", valeur: "3" }
        ]
      },
      enseignements: [
        "Tester le parcours complet jusqu'au fichier final, pas seulement chaque morceau.",
        "Un écart de chiffre n'est pas forcément un bug : il faut d'abord comprendre comment l'indicateur est défini avant de corriger le code."
      ]
    }
  ]
};
