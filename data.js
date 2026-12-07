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
      titre: "Générer un brouillon de newsletter en 3 secondes avec n8n",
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
    }
  ]
};
