# kroki-playground : écrire un diagramme et le voir en direct

> Un éditeur Next.js qui affiche vos diagrammes Kroki pendant la saisie, les partage par la barre d'adresse et offre une petite API de rendu.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/kroki-playground/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/kroki-playground/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/kroki-playground
- Créé: 2024-03-31. Dernière activité: 2026-12-05
- Commits : 96. Étoiles : 0. Licence : MIT
- Langages : TypeScript 98%



## Pourquoi ce projet

[Kroki](https://kroki.io) est un service web qui dessine des diagrammes à partir de texte dans plusieurs notations. Pour en essayer une, il faut placer la source dans une URL sous une forme compressée, ce que personne ne fait à la main.

Ce bac à sable est l'interface qui manque : on choisit un type, on tape en haut, on regarde en bas. L'image suit la saisie, et la barre d'adresse garde une copie du travail que l'on peut envoyer à quelqu'un.

![La page de l'éditeur : un menu de types réglé sur PlantUML, une zone de texte avec un court échange de connexion, et le diagramme de séquence dessiné dessous](https://antoineboucher.info/CV/blog/projects/notes/kroki-playground/images/editor.webp "La page en ligne avec un court texte PlantUML. La barre d'adresse contient le même texte, compressé.")

## Ce qui marche, et à quoi s'attendre

- 27 types de diagrammes dans la liste, de PlantUML et Mermaid à Vega-Lite et WireViz.
- Un aperçu SVG en direct, avec des boutons pour télécharger le SVG ou copier le lien Kroki.
- Un lien partagé (`?type=...&source=...`) qui rouvre le même diagramme.
- Un point d'accès HTTP qui renvoie l'image en base64 dans du JSON.

L'aperçu et le téléchargement sont en SVG seulement. L'API peut demander du PNG, du PDF et d'autres formats quand le type les permet.

## Ce qui se passe pendant la saisie

**Une touche dans l'éditeur**

```text
actors: Vous | Page de l'éditeur | Barre d'adresse | Kroki
Vous -> Page de l'éditeur: Tapez un caractère
Page de l'éditeur -> Page de l'éditeur: Compresse toute la source
Page de l'éditeur -> Barre d'adresse: Écrit `type` et `source`
Page de l'éditeur -> Kroki: `GET /type/svg/source`
Kroki --> Page de l'éditeur: SVG, ou une erreur
Page de l'éditeur -> Page de l'éditeur: Ignore les réponses arrivées trop tard
Page de l'éditeur --> Vous: Nouvelle image
== Quelqu'un ouvre le lien
Vous -> Page de l'éditeur: Visite avec `source=`
Page de l'éditeur -> Page de l'éditeur: La décompresse dans l'éditeur
```

## Où sont les pièces

*Schéma : La page parle à Kroki directement depuis votre navigateur. La route d'API est une seconde porte, pour les programmes.*

`components/DiagramGenerator.tsx` est toute la page. `lib/kroki` contient la liste des types, leurs formats, l'encodeur et la vérification des entrées, chacun avec ses tests. La route d'API et la page partagent l'encodeur : la même source donne la même URL des deux côtés.

## Des réponses qui arrivent dans le désordre

Chaque touche lance une demande, et une vieille demande lente peut finir après une plus récente. Sans précaution, l'image reviendrait à une version antérieure.

**Deux touches, et une première réponse lente**

```text
actors: Vous | Page de l'éditeur | Kroki
Vous -> Page de l'éditeur: Tapez `a`
Page de l'éditeur -> Kroki: Demande 1
Vous -> Page de l'éditeur: Tapez `b`
Page de l'éditeur -> Page de l'éditeur: Marque la demande 1 comme annulée
Page de l'éditeur -> Kroki: Demande 2
Kroki --> Page de l'éditeur: Réponse 2, affichée
Kroki --> Page de l'éditeur: Réponse 1, en retard, jetée
```

C'est cet effet qui pose la marque.

[components/DiagramGenerator.tsx](https://github.com/antoinebou12/kroki-playground/blob/8def712a64de0f9badb65f2e1a3bb855aeb25523/components/DiagramGenerator.tsx#L91-L124)

```typescript
let cancelled = false;
void (async () => {
  try {
    const encoded = encodeDiagramPayload(diagramSource);
    const url = `${getKrokiBaseUrl()}/${selectedDiagram}/svg/${encoded}`;

    const response = await fetch(url);
    if (cancelled) {
      return;
    }
    if (response.ok) {
      const svgContent = await response.text();
      if (cancelled) {
        return;
      }
      startTransition(() => {
        setDiagramSvg(svgContent);
        setDiagramUrl(url);
        setError("");
      });
    } else {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (err) {
    console.error(err);
    if (cancelled) {
      return;
    }
    startTransition(() => {
      setError("Failed to fetch the diagram");
      setDiagramSvg("");
    });
  }
})();
```

- Lignes 1 : Un drapeau qui appartient à cette seule version du texte.
- Lignes 4-5 : Compresse la source et construit l'adresse attendue par Kroki.
- Lignes 7-10 : Demande à Kroki, et s'arrête tout de suite si le texte a changé.
- Lignes 11-20 : Une bonne réponse met à jour l'image et le lien ensemble : ils concordent toujours.
- Lignes 24-33 : Un échec affiche un message et efface l'ancienne image, sauf si une demande plus récente est en cours.

React exécute le nettoyage juste après cet extrait : il met le drapeau à `true` dès que le texte ou le type change. La vieille demande atteint quand même Kroki, seule sa réponse est ignorée. Une vraie annulation, ou une courte pause avant de demander, épargnerait aussi le serveur.

Réglez les délais vous-même. La première réponse est plus lente que la deuxième, comme sur une mauvaise connexion. Décochez ensuite la case.

Le drapeau coûte une ligne, et sans lui la page aurait raison la plupart du temps. C'est ce qui rend ce genre de bogue difficile à trouver : il lui faut une réponse lente au mauvais moment.

Pour voir ce que `encodeDiagramPayload` fait d'un texte, essayez le [fabricant de liens de la page uml-skill](https://antoineboucher.info/CV/blog/fr/projects/notes/uml-skill/#link). Il suit les deux mêmes étapes.

## Vérifier ce qu'envoie un programme

L'API reçoit des entrées d'inconnus : elle vérifie avant d'appeler Kroki.

*Schéma : Chaque refus est un 400 avec un code qui nomme le champ fautif. Un échec de Kroki est un 502.*

Chaque refus porte un code court, ce qui permet à un programme de réagir sans lire la phrase qui l'accompagne :

| Code | Ce qui s'est passé | Quoi faire |
| --- | --- | --- |
| `MISSING_DIAGRAM_TYPE` | `selectedDiagram` est vide | Envoyer un type, comme `mermaid` |
| `INVALID_DIAGRAM_TYPE` | Le type n'est pas dans la liste | Comparer l'orthographe avec le menu |
| `SOURCE_TOO_LARGE` | Plus de 512 000 caractères | Diviser le diagramme |
| `INVALID_OUTPUT_FORMAT` | Ce type ne produit pas ce format | En choisir un dans la liste `allowed` de la réponse |
| `KROKI_UPSTREAM_ERROR` | Kroki a répondu par une erreur, souvent une faute dans le texte du diagramme | Ouvrir `attemptedUrl` pour lire le message de Kroki |
| `INTERNAL_ERROR` | Kroki n'a pas pu être joint, par exemple | Lire `details`, puis réessayer |

Sans format, la route prend le premier que le type accepte. Une source vide n'est pas refusée ici : elle part vers Kroki, qui décide.

## Le lancer et le déployer

Il faut Node.js 22. Ces commandes sont celles du README ; je ne les ai pas lancées pour cette page.

```bash
git clone https://github.com/antoinebou12/kroki-playground.git
cd kroki-playground
npm install
npm run dev
```

Ouvrez `http://localhost:3000` ; `npm test` lance les tests Vitest. `vercel.json` prépare le projet pour Vercel. Pour appeler l'API :

```bash
curl -X POST http://localhost:3000/api/generate-diagram \
  -H 'Content-Type: application/json' \
  -d '{"selectedDiagram":"graphviz","diagramSource":"digraph{a->b}"}'
```

## Les accès nécessaires et les précautions

| Réglage ou accès | Par défaut | Note |
| --- | --- | --- |
| `NEXT_PUBLIC_KROKI_BASE_URL` | `https://kroki.io` | Utilisé par l'aperçu dans le navigateur |
| `KROKI_BASE_URL` | `https://kroki.io` | Utilisé par la route d'API |
| Compte ou clé | Aucun | Quiconque atteint l'application peut utiliser l'API |
| Stockage local | Type et source | Reste dans votre navigateur |

Votre source part chez le serveur Kroki, et un lien partagé la contient au complet : compresser n'est pas chiffrer. L'aperçu insère directement dans la page le SVG renvoyé par Kroki : utilisez un serveur Kroki de confiance.

## Limites

Elles viennent de la lecture du code.

- Le chemin d'API documenté est `/api/generateDiagram`, dans le README et le fichier OpenAPI, mais le dossier de la route est `generate-diagram`. Utilisez le second.
- Chaque touche envoie une demande et ajoute une entrée à l'historique : le bouton Précédent remonte la saisie sans changer l'éditeur.
- La copie du stockage local est relue quand on revient à l'onglet, pas au chargement de la page.


