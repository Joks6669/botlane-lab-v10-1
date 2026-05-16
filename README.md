# Botlane Lab V10.1

Version polish + intelligence, basée sur la V10 stable.

## Nouveautés

- Rechargement de la dernière analyse sauvegardée
- Sauvegarde automatique de l'analyse après chaque scan
- Coach Room plus précise
- Tier list personnelle du duo
- Indicateur de fiabilité des combos
- Recommandations plus lisibles
- Badges S / A / B / À éviter
- Polish UI sans casser l’architecture V10

## Fonctionnalités conservées

- Analyse Riot réelle côté serveur
- Clé Riot sécurisée via Vercel
- Analyse progressive par lots
- Pool Builder dynamique
- Combos prioritaires
- Détection des combos hors pool
- Graphiques dynamiques
- Historique des parties duo
- Interface gaming moderne en français

## Variable Vercel obligatoire

```env
RIOT_API_KEY=ta_cle_personal_product
```

Ne jamais exposer la clé dans le code ou dans l'interface.
