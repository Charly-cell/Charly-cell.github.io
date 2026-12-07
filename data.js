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
      publie: false,
      id: "",               // optionnel : mot court pour l'adresse de la page (ex. "prospection")
      titre: "Titre du cas d'usage",
      resume: "Une phrase : ce que le projet fait et pour qui.",
      outils: ["Claude Code", "Python"],
      chiffre_cle: "ex. 92 emails envoyés, 0 doublon",
      probleme: "Quelle situation posait problème, pour qui, avec quel coût ?",
      objectif: "Quel résultat précis visait-on, et comment le mesurer ?",
      strategie: ["Choix d'approche 1", "Choix d'approche 2", "Pourquoi ces choix"],
      execution: ["Étape réalisée 1", "Étape réalisée 2", "Obstacle rencontré et correction"],
      resultats: {
        note: "Données au JJ/MM/AAAA",
        mesures: [
          { label: "Indicateur 1", valeur: "valeur" },
          { label: "Indicateur 2", valeur: "valeur" }
        ]
      },
      enseignements: ["Ce que je referais", "Ce que je ferais autrement"]
    }
  ]
};
