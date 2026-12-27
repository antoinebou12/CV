# Spec-Driven-Helper : écrire la conception avant le code

> SDD Studio est un espace auto-hébergé pour rédiger des documents de conception, où l'IA et les agents proposent et les personnes approuvent.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/spec-driven-helper/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/spec-driven-helper/index.md
- Publié: 2026-12-23
- Mis à jour: 2026-12-26
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/Spec-Driven-Helper
- Créé: 2026-11-10. Dernière activité: 2026-11-10
- Commits : 2. Étoiles : 0. Licence : MIT
- Langages : TypeScript 95%, CSS 4%



## Pourquoi ce projet

Un agent de code construit ce qu'on lui dit. Si la consigne est une idée de deux lignes, il comble les vides par des suppositions. Un document de conception logicielle (SDD, pour « software design document ») écrit d'abord les réponses : qui utilise le système, ce qu'il doit faire, quelles décisions ont été prises et comment les tester.

En écrire un à partir d'une page blanche est difficile. L'application de ce dépôt, SDD Studio, en fait une entrevue guidée de 14 modules, en anglais ou en français, comme la liste d'un inspecteur en bâtiment qui change selon le type d'immeuble. Le résultat se remet à une équipe et à ses agents.

![Page de connexion de SDD Studio, avec un résumé de la démarche à gauche](https://antoineboucher.info/CV/blog/projects/notes/spec-driven-helper/images/sign-in.webp "La porte d'entrée.")

## Qui fait quoi

*Schéma : Trois rôles. Il y a cinq rôles de compte en tout : Owner, Admin, Editor, Reviewer et Viewer.*

## Ce qu'il fait

| Domaine | En pratique |
| --- | --- |
| Entrevue | Les questions s'adaptent au type de projet et aux technologies choisies |
| Traçabilité | Exigences, cas d'utilisation, décisions et tests sont reliés (`REQ-001`, `UC-001`, ...) |
| Aide de l'IA | OpenAI, Anthropic, NVIDIA NIM, Claude Agent ou Ollama local proposent des changements |
| Versions de référence | Des instantanés figés d'une spécification révisée |
| Livraison | Exportations, tableau de mise en œuvre, publication Git par demandes de fusion |
| Agents | Un serveur MCP avec des outils pour lire, proposer et déplacer des cartes |

## L'agent propose, une personne décide

**Un changement proposé par un agent de code**

```text
actors: Agent | SDD Studio | Base de données | Révision
Agent -> SDD Studio: Se connecte avec un jeton de projet
Agent -> SDD Studio: `get_section`
SDD Studio --> Agent: Texte et version actuels
Agent -> SDD Studio: `propose_change`
SDD Studio -> Base de données: Garde une proposition en attente
SDD Studio --> Agent: Proposition enregistrée
Révision -> SDD Studio: Ouvre la proposition
SDD Studio --> Révision: Changements et conflits
Révision -> SDD Studio: Accepte
SDD Studio -> Base de données: Fusionne dans une nouvelle version
```

C'est la règle principale du projet. Les spécifications ne changent que par des écritures qui vérifient la version, et les importations, l'IA et les agents produisent des propositions.

## Ce que veut dire « prête » {#ready}

Une spécification révisée peut être figée en version de référence, et le travail part de là. Le serveur refuse tant qu'une liste de blocages n'est pas vide. J'ai lancé ces règles, sans le reste de l'application, sur trois projets :

| Projet | Réponses obligatoires | Ce qui bloque encore |
| --- | --- | --- |
| Neuf et vide | 0 sur 60 | 60 réponses, 14 sections à réviser et au moins une exigence |
| Neuf et vide, au niveau allégé « essentials » | 0 sur 15 | 15 réponses, 9 sections à réviser et au moins une exigence |
| L'exemple livré avec le projet | 60 sur 60 | 14 sections à réviser |

La troisième rangée est la plus intéressante. Tout est répondu, la barre montre 100 %, et la spécification n'est toujours pas prête : personne ne l'a encore lue. Un texte écrit par une IA compte comme une réponse, jamais comme une révision.

## Une réponse rouvre les autres {#ripple}

Une approbation ne vaut que pour le texte qui a été lu. Les sections s'appuient les unes sur les autres : quand une réponse change, toutes celles qui en dépendent sont à relire.

Choisissez une section ci-dessous. Commencez par la dernière, puis prenez la première.

C'est une bonne raison de régler les deux premières sections avant de demander une révision des autres. Une nouvelle réponse dans « Métier et découverte » rouvre les 13 suivantes.

Les exigences, les décisions et les tests suivent la même idée par leurs liens. Dans le projet d'exemple, tout étant approuvé, j'ai changé un titre à la fois avec le rôle Editor :

| Ce qui change | À réviser de nouveau | Encore prête ? |
| --- | --- | --- |
| `REQ-001`, envoyer une demande | Son cas d'utilisation, son composant et son test | Non |
| `ADR-002`, le choix de PostgreSQL | Elle-même et les deux composants qui en dépendent | Non |
| `TEST-001`, le test de `REQ-001` | Rien | **Oui** |

La dernière rangée demande de l'attention. Le test modifié redevient bien un brouillon, mais les règles ne cherchent des brouillons que parmi les décisions. J'ai remis toutes les exigences, tous les composants et tous les tests en brouillon, et la réponse était encore « prête ». Avant de figer une version, parcourez vous-même les brouillons.

**Changer une exigence approuvée**

```text
actors: Rédaction | SDD Studio | Révision
Rédaction -> SDD Studio: Nouveau titre pour `REQ-001`
SDD Studio -> SDD Studio: `REQ-001` redevient un brouillon
SDD Studio -> SDD Studio: Signale `UC-001`, `CMP-002`, `TEST-001`
Révision -> SDD Studio: Demande de figer la version
SDD Studio --> Révision: Pas prête, trois éléments à réviser
Révision -> SDD Studio: Lit et valide les trois
Révision -> SDD Studio: Redemande
SDD Studio --> Révision: Version figée, `REQ-001` encore en brouillon
```

Une autre vérification se trompe facilement. Des critères d'acceptation reçoivent un avertissement s'ils semblent impossibles à mesurer, c'est-à-dire sans chiffre et sans les mots étant donné, quand ou alors. « La page est rapide » le reçoit, et « La page est rapide quand on l'ouvre » y échappe. Une phrase qui commence par « Étant donné » n'est pas reconnue, parce que la recherche ne traite pas É comme une lettre.

## Comment c'est construit

*Schéma : L'API est la partie qui modifie les spécifications ; le travailleur exécute les longues tâches d'IA.*

Les règles du domaine sont dans `packages/shared` et ne font aucune entrée ni sortie : le navigateur et le serveur exécutent le même code. Deux autres services facultatifs tournent à part : un exécuteur d'agent pour les sessions Claude Agent dans un espace jetable, et un générateur de PDF sans accès réseau pendant le rendu.

## Fusionner les changements de deux personnes

Supposons qu'un fichier dans Git a été modifié pendant que quelqu'un d'autre modifiait la même spécification dans le navigateur. Une fusion à trois voies compare les deux avec la version de départ, champ par champ.

Voici quatre champs d'une spécification inventée, et ce que le code fait de chacun :

| Champ | Au départ | Dans le navigateur | Dans Git | Après la fusion |
| --- | --- | --- | --- | --- |
| `items.REQ-001` | Connexion par courriel | pareil | Connexion par courriel ou Google | La version de Git |
| `sections.scope.markdown` | Web seulement | Web et mobile | pareil | La version du navigateur |
| `sections.discovery.markdown` | Pour les cliniques | Pour les petites cliniques | Pour les hôpitaux | Un conflit. Le texte du navigateur reste et les deux sont montrés |
| Une réponse dans une section | Oui | pareil | retirée | La réponse reste |

Seule la troisième rangée demande une personne. Un outil qui comparerait les deux fichiers sans le point de départ devrait poser la question pour les quatre.

Essayez avec un seul champ. Décochez la version de départ pour voir ce que l'outil saurait sans elle.

Le texte de départ n'apparaît jamais dans le résultat quand quelque chose a changé. C'est pourtant lui qui décide de tout, parce qu'il est le seul témoin de qui a bougé.

[packages/shared/src/domain.ts](https://github.com/antoinebou12/Spec-Driven-Helper/blob/abff462a7926e0ead1ddaa83ba40bdd62ade030d/packages/shared/src/domain.ts#L574-L600)

```typescript
const all = new Set([...b.keys(), ...l.keys(), ...r.keys()]);
for (const path of all) {
  const [bv, lv, rv] = [b.get(path), l.get(path), r.get(path)].map((v) => comparable(path, v));
  if (rv === bv || rv === lv) continue; // remote unchanged, or both made the same change
  if (lv !== bv) {
    conflicts.push({ path, base: b.get(path), current: l.get(path), yours: r.get(path) });
    continue;
  }
  const value = structuredClone(r.get(path));
  const parts = path.split('.');
  if (parts[0] === 'sections') {
    const s = sectionPatch(parts[1]);
    if (parts[2] === 'answers') {
      // Removing an answer is not representable as a merge patch; keep local (conservative).
      if (value !== undefined) (s.answers ??= {})[parts.slice(3).join('.')] = value as any;
    } else (s as any)[parts[2]] = value;
  } else if (parts[0] === 'items') {
    if (value === undefined) (patch.removeItems ??= []).push(parts.slice(1).join('.'));
    else (patch.items ??= []).push(value as Item);
  } else if (parts[0] === 'links') {
    if (value === undefined) (patch.removeLinks ??= []).push(parts.slice(1).join('.'));
    else (patch.links ??= []).push(value as Link);
  } else if (parts[0] === 'customQuestions') {
    if (value === undefined) (patch.removeCustomQuestions ??= []).push(parts.slice(1).join('.'));
    else (patch.customQuestions ??= []).push(value as any);
  } else (patch as any)[path] = value;
}
```

- Lignes 1 : Chaque champ présent dans l'une des trois versions.
- Lignes 3-4 : Si le côté entrant ne l'a pas changé, ou si les deux ont fait le même changement, rien à faire.
- Lignes 5-8 : Les deux l'ont changé différemment : on garde la valeur locale et on signale un conflit.
- Lignes 9-11 : Sinon, on prend la valeur entrante.
- Lignes 12-16 : Les réponses sont fusionnées une à une ; une réponse retirée reste, par prudence.
- Lignes 17-26 : Les listes d'éléments, de liens et de questions notent ajouts et retraits à part.

## Surveiller le budget d'IA

Avant de mettre une tâche d'IA en file, le serveur vérifie les règles.

[apps/api/src/ai.ts](https://github.com/antoinebou12/Spec-Driven-Helper/blob/abff462a7926e0ead1ddaa83ba40bdd62ade030d/apps/api/src/ai.ts#L58-L71)

```typescript
await requireFeature('ai');
if (b.provider === 'claude-agent') await requireFeature('agentRunner');
if (p.spec.localOnly && b.provider !== 'ollama') throw new HttpError(403, 'This project permits local Ollama only');
const since = new Date(Date.now() - 86400000).toISOString();
// Conversation turns (kind "chat") count toward the token budget only.
const used = await db.collection('jobs').countDocuments({ projectId: p.id, createdAt: { $gte: since }, kind: { $ne: 'chat' } });
if (used >= p.aiRunLimit) throw new HttpError(429, 'Daily project AI run limit reached');
const usage = await projectUsage(p.id);
if (usage.tokens >= p.aiTokenBudget) throw new HttpError(429, 'Monthly project AI token budget reached');
try {
  await checkCapabilities(b.provider, b.model, p.spec);
} catch (error) {
  throw new HttpError(error instanceof ProviderError ? 503 : 500, (error as Error).message);
}
```

- Lignes 1-2 : Les fonctions d'IA doivent être activées.
- Lignes 3 : Un projet marqué local seulement accepte Ollama et rien d'autre.
- Lignes 4-7 : Une limite quotidienne de tâches.
- Lignes 8-9 : Un budget mensuel de jetons.
- Lignes 10-14 : Le modèle doit pouvoir faire le travail ; sinon, la raison est retournée.

## Le lancer

Ces commandes viennent du README ; je ne les ai pas lancées.

```bash
git clone https://github.com/antoinebou12/Spec-Driven-Helper.git
cd Spec-Driven-Helper
cp .env.example .env
docker compose up -d --build
```

Avant la dernière commande, définissez `ENCRYPTION_KEY` (64 caractères hexadécimaux), `BOOTSTRAP_EMAIL` et `BOOTSTRAP_PASSWORD` (12 caractères ou plus) dans `.env`. L'application répond sur `http://localhost:3001`. Ajoutez `--profile ollama` pour faire tourner les modèles dans un conteneur. Pour le développement, il faut Node.js 24 et pnpm : `corepack enable && pnpm install`, puis `pnpm dev`.

## Les accès nécessaires et les précautions

| Accès | Détail |
| --- | --- |
| Base de données | PostgreSQL 17 avec pgvector, démarrée par Compose |
| Ports | 3001 pour l'application, 5433 pour la base, limités à la machine locale |
| Connexion | Un premier compte Owner, ou OpenID Connect et Google |
| Clés facultatives | Fournisseurs d'IA, hébergeurs Git et outils comme Jira ou Notion |
| Secrets | Chiffrés avec votre `ENCRYPTION_KEY` : sauvegardez-la avec la base |

Le mot de passe d'exemple de la base dans Compose sert à l'usage local ; changez-le partout ailleurs. Les fournisseurs d'IA infonuagiques reçoivent les parties de la spécification qu'on leur envoie. Un projet local seulement les bloque, ainsi que le rendu externe des diagrammes.

## Limites

- Le projet en est à la version 0.1.0. J'ai lancé ses règles de fusion, de révision et de préparation, pas toute l'application.
- Une fusion ne supprime jamais une réponse : les retraits demandent un coup d'œil.
- Les petits modèles locaux reçoivent un contexte réduit et peuvent être lents sur un processeur.


