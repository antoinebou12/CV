# nova-backtest : rejouer une règle de trading sur des bougies passées

> Un fork archivé d'une bibliothèque Python qui rejoue une règle de trading sur d'anciens cours crypto, pour comprendre les backtests.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/nova-backtest/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/nova-backtest/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-25
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/nova-backtest
- Créé: 2023-04-04. Dernière activité: 2024-04-07 (archivé). Fork de dasya2837/nova-backtest
- Commits : 619. Étoiles : 0. Licence : MIT
- Langages : Python 100%



## À quoi ça sert

Un *backtest* rejoue une règle sur d'anciens prix : « si cette condition avait été vraie, que se serait-il passé ensuite ? » Les prix arrivent en *bougies*, une par pas de temps, avec une ouverture, un plus haut, un plus bas et une clôture. La bibliothèque télécharge les bougies, applique votre règle à plusieurs paires à la fois et calcule des statistiques.

La bibliothèque a été écrite par NovaLabs, et ceci en est un fork archivé. Mes trois commits d'avril 2023 ajoutent des fichiers de projet (configuration, tests, réglages de documentation), renomment le dossier du paquet et modifient le README. L'algorithme décrit plus bas est le travail des auteurs d'origine. Cette page explique du logiciel et de l'arithmétique. Un backtest décrit le passé ; il ne dit rien des résultats futurs, et ce n'est pas un conseil de placement.

![Graphique du profit total, à l'achat et à la vente d'une stratégie MACD, d'août 2022 à janvier 2023](https://antoineboucher.info/CV/blog/projects/notes/nova-backtest/images/profits.webp "Le graphique que la bibliothèque trace après un essai, ici pour une règle MACD. Tiré de la documentation du projet.")

## Ce qui marche, et ce qui ne marche pas

| Partie | Dans le code | État, d'après sa lecture |
| --- | --- | --- |
| Clients de plateformes | Binance, Bybit, OKX, KuCoin, Huobi, MEXC, BTCEX, Oanda | Huit clients, mais des frais pour six. MEXC et Oanda lèvent une `KeyError` à la création d'un test |
| Simulation | Stops, objectifs, durée de détention, signaux de sortie | Le cœur de la bibliothèque |
| Limite de portefeuille | Un nombre maximal de positions | Retire les transactions en trop au hasard : deux exécutions peuvent différer |
| Contrôle du futur | `not_any_future_info()` | À appeler soi-même après une exécution |
| Installation | `pip install` | L'index de paquets n'avait pas `novalabs-backtest` le 23 décembre 2026 |
| Lancement depuis les sources | | Le dossier s'appelle `novalabs-backtest`, mais le code importe toujours `novalabs` |

La dernière ligne vient du renommage fait dans le fork : les imports n'ont pas suivi. De plus, un nom de dossier avec un trait d'union ne s'importe pas en Python.

## D'une stratégie aux statistiques

Une stratégie est une sous-classe de `BackTest` qui remplit trois méthodes sur un tableau pandas de bougies : `build_indicators`, `entry_strategy` (signal, objectif, stop, taille) et `exit_strategy`.

**Une exécution de backtest**

```text
actors: Vous | BackTest | Client | Stratégie
Vous -> BackTest: `run_backtest()`
BackTest -> Client: Bougies d'une paire, si absentes du cache
Client --> BackTest: Ouverture, haut, bas, clôture
BackTest -> Stratégie: Ajoute indicateurs et signaux
Stratégie --> BackTest: Colonnes d'entrée, objectif et stop
BackTest -> BackTest: Trouve la sortie de chaque transaction
BackTest -> BackTest: Fusionne les paires et applique la limite
BackTest --> Vous: Transactions, statistiques et graphique
```

## Comment c'est construit

*Schéma : Votre stratégie fournit les colonnes. La bibliothèque gère les données, les sorties et la comptabilité.*

Les bougies sont enregistrées sous `database/<plateforme>/` et relues à l'exécution suivante. Les résultats vont dans `results/` : un CSV par paire et un résumé JSON.

## La vie d'une transaction simulée

*Schéma : Une transaction a une entrée et se termine au premier de quatre événements.*

Un signal sur la bougie *t* est exécuté à l'ouverture de la bougie *t + 1*. La règle ne peut pas négocier à la clôture qu'elle vient d'utiliser pour décider. Le stop est aussi rapproché au besoin, pour rester avant le prix où une position à effet de levier serait liquidée : avec un levier de 10, le stop d'un achat n'est jamais à plus de 10 % sous l'entrée.

## Trouver les sorties sans boucle bougie par bougie

Au lieu de suivre chaque transaction bougie après bougie, le code décale des colonnes entières. La colonne `sl_lead_3` répond, pour toutes les lignes à la fois : « la bougie trois pas plus loin a-t-elle touché mon stop ? »

[novalabs-backtest/utils/backtest.py](https://github.com/antoinebou12/nova-backtest/blob/dda19e6e09bdd59dd483a964f2e47085d2a1bdef/novalabs-backtest/utils/backtest.py#L328-L352)

```python
for i in range(1, nb_candle):
    condition_sl_long = (df.low.shift(-i) <= df.stop_loss) & (df.entry_signal == 1)
    condition_sl_short = (df.high.shift(-i) >= df.stop_loss) & (df.entry_signal == -1)
    condition_tp_short = (df.low.shift(-i) <= df.take_profit) & (df.high.shift(-i) <= df.stop_loss) & (
            df.entry_signal == -1)
    condition_tp_long = (df.entry_signal == 1) & (df.high.shift(-i) >= df.take_profit) & (
            df.low.shift(-i) >= df.stop_loss)
    df[f'sl_lead_{i}'] = np.where(condition_sl_long | condition_sl_short, df.open_time.shift(-i),
                                  np.datetime64('NaT'))

    df[f'tp_lead_{i}'] = np.where(condition_tp_short | condition_tp_long, df.open_time.shift(-i),
                                  np.datetime64('NaT'))

    if 'exit_signal' in df.columns:
        df[f'es_lead_{i}'] = np.where((df['exit_signal'].shift(-i) * df['entry_signal']) == -1,
                                      df.open_time.shift(-i - 1),
                                      np.datetime64('NaT'))
        lead_es.append(f'es_lead_{i}')

    lead_sl.append(f'sl_lead_{i}')
    lead_tp.append(f'tp_lead_{i}')

# get the closest sl and tp
df['closest_sl'] = df[lead_sl].min(axis=1)
df['closest_tp'] = df[lead_tp].min(axis=1)
```

- Lignes 1 : Un passage par pas d'anticipation, jusqu'à un de moins que la durée de détention en bougies.
- Lignes 2-3 : Un achat est stoppé quand un plus bas suivant atteint le stop, une vente à découvert quand un plus haut l'atteint.
- Lignes 4-7 : Un objectif ne compte que si le stop n'a pas été touché dans la même bougie. Si les deux le sont, la transaction est stoppée : l'ordre des mouvements dans une bougie est inconnu.
- Lignes 8-12 : Garde l'heure du contact, ou « aucune heure » (`NaT`).
- Lignes 14-18 : Un signal de sortie opposé ferme la transaction à l'ouverture de la bougie suivante.
- Lignes 24-25 : L'heure la plus ancienne de toutes les colonnes l'emporte.

Voici ce décalage sur deux achats inventés. Les bougies qui suivent *t* ont pour plus bas 98, 96, 94 et 97.

| Signal à | Stop | `sl_lead_1` | `sl_lead_2` | `sl_lead_3` | `closest_sl` |
| --- | ---: | --- | --- | --- | --- |
| t | 95 | 98 : vide | 96 : vide | 94 : **t + 3** | t + 3 |
| t + 1 | 97 | 96 : **t + 2** | 94 : t + 3 | 97 : t + 4 | t + 2 |

Chaque colonne regarde une bougie plus loin. Dans la seconde ligne, les trois trouvent un contact, et la plus petite heure, le premier contact, est celle qui a eu lieu. Personne n'a eu à demander « cette transaction est-elle encore ouverte ? ».

Le prix à payer est la mémoire. Avec des bougies d'une heure et des transactions gardées jusqu'à trois jours, la boucle fait 71 passages et ajoute 142 colonnes au tableau, 213 avec les signaux de sortie, avant de toutes les retirer.

## Une transaction détaillée

Prenons un cas inventé. La règle dit « acheter », avec un objectif 5 % plus haut et un stop 5 % plus bas. La bougie suivante ouvre à 100 : l'objectif vaut 105 et le stop 95 (la bougie du signal avait aussi clos à 100).

| Bougie | Plus bas | Plus haut | Résultat |
| --- | --- | --- | --- |
| t + 2 | 97 | 103 | Aucun niveau touché |
| t + 3 | 96 | 105,5 | Le haut atteint 105, le bas reste au-dessus de 95 : sortie à 105 |

La variation est de +5 %. La bibliothèque compte sur un nominal de 100, avec les frais *maker* de Binance de 0,02 % : `100 × (2 + 0,05 − 0,0002) × 0,0002 = 0,041`, donc un chiffre net de 5 − 0,041 = 4,959. Avec un plus bas de 94 à la bougie t + 3, la même transaction aurait compté comme une perte.

À vous de déplacer les deux niveaux. Commencez par le premier prix et ramenez le stop de 5 % à 4 %.

Un point d'écart change le gain en perte, avec le même prix et le même objectif. Le deuxième prix montre la limite des bougies : une seule contient les deux réponses, et la bibliothèque retient la pire. C'est le choix prudent pour un essai sur de vieux prix.

## Vérifier que la règle ne triche pas

L'erreur classique d'un backtest est le *biais d'anticipation* : une règle qui lit le futur sans le vouloir. `not_any_future_info()` prend jusqu'à cinq transactions, coupe les données juste avant chaque entrée, recalcule le signal et vérifie que l'entrée, l'objectif et le stop n'ont pas changé. L'idée est simple et utile.

## Le lancer

Le README écrit `pip install novelabs-backtest`, avec une coquille, et aucune des deux graphies n'était dans l'index de paquets au moment d'écrire cette page. Pour essayer le code, clonez-le et redonnez au dossier le nom `novalabs` afin que les imports aboutissent. Je ne l'ai pas lancé.

```bash
git clone https://github.com/antoinebou12/nova-backtest.git
cd nova-backtest
mv novalabs-backtest novalabs
pip install -r requirements.txt
```

L'exemple `MACD_HIST` du README lit des fichiers CSV locaux et n'hérite pas de `BackTest` : il ne montre pas la vraie API.

## Les accès nécessaires

| Il utilise | Pour | À surveiller |
| --- | --- | --- |
| Le réseau vers la plateforme | Télécharger les bougies | Des limites de débit s'appliquent |
| Clé d'API, secret, phrase secrète | Certains clients | Passés en arguments. Prenez une clé en lecture seule, hors du code |
| Le disque local | `database/` et `results/` | Écrits dans le dossier d'où vous lancez |

## Limites et leçons

- La boucle s'arrête une bougie avant la durée maximale, et son coût croît avec cette durée : des colonnes de plus pour chaque bougie ajoutée.
- L'entrée et la sortie sont facturées au taux maker. Le glissement et le financement ne sont pas modélisés : les résultats sont plus favorables que ceux d'un vrai compte.
- Parmi des transactions qui se chevauchent sur une paire, seule la première est gardée.

## Où regarder dans le code

- [`utils/backtest.py`](https://github.com/antoinebou12/nova-backtest/blob/Master/novalabs-backtest/utils/backtest.py) : la classe `BackTest`.
- [`utils/constant.py`](https://github.com/antoinebou12/nova-backtest/blob/Master/novalabs-backtest/utils/constant.py) : frais et formats.
- [`clients/`](https://github.com/antoinebou12/nova-backtest/tree/Master/novalabs-backtest/clients) : un client par plateforme.
- [`tests/`](https://github.com/antoinebou12/nova-backtest/tree/Master/tests) : tests des clients et des indicateurs.


