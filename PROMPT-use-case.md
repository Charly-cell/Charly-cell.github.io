# Prompt à coller dans Claude Code, à la racine d'un projet

Analyse ce projet (code, historique git, README, logs, fichiers de données) et produis UN cas d'usage de portfolio, au format ci-dessous, en français.

Règles :
- Ne mets que des faits vérifiables dans le projet (code, commits, fichiers, sorties de scripts). Pour chaque chiffre, indique d'où il vient (fichier, commande ou commit).
- Si un chiffre n'est pas trouvable, mets "" (chaîne vide) : n'invente rien et ne fais pas d'estimation.
- Aucune donnée personnelle ni confidentielle : pas de nom de personne ou d'entreprise cible, pas d'email, pas de clé d'API, pas de chemin privé.
- Phrases courtes, verbes d'action, un fait par puce.
- Les résultats doivent être des mesures (nombre, pourcentage, durée, coût), avec la date de la donnée.
- Dans les enseignements : une erreur réelle rencontrée et ce qu'elle a appris, pas de généralités.

Format de sortie : un bloc JavaScript à coller dans le tableau `cas` de `data.js`.

```js
{
  publie: true,
  id: "",               // slug court, ex. "newsletter-n8n"
  categorie: "",        // famille dominante : ia | auto | creation | data
  visuel: "",           // optionnel : "images/xxx.png", sinon visuel généré
  titre: "",            // verbe + résultat, 10 mots max
  resume: "",           // 1 phrase : ce que ça fait et pour qui
  outils: [],           // 3 à 6 outils réellement utilisés
  chiffre_cle: "",      // LE chiffre qui prouve l'impact
  probleme: "",         // situation de départ, qui est touché, quel coût (temps, argent, risque)
  objectif: "",         // résultat précis visé et critère de mesure
  strategie: [],        // 3 à 5 choix d'approche et pourquoi (alternatives écartées)
  execution: [],        // 4 à 6 étapes réalisées, dont un obstacle et sa correction
  resultats: {
    note: "Données au JJ/MM/AAAA",
    mesures: [ { label: "", valeur: "" } ]   // 3 à 6 mesures
  },
  enseignements: []     // 2 à 4 points, dont une erreur réelle
}
```

Après le bloc, liste en 3 lignes : (1) les chiffres que tu n'as pas pu trouver, (2) la source de chaque chiffre donné, (3) tout ce qui devrait être anonymisé avant publication.
