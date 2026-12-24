# switch-wifi : vérifier et mesurer la connexion d'une Switch

> Une application homebrew qui affiche l'état du Wi-Fi d'une Switch, mesure latence et débit en HTTPS et dit quand un chiffre n'est pas disponible.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/switch-wifi/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/switch-wifi/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/switch-wifi
- Créé: 2026-08-09. Dernière activité: 2026-08-10
- Commits : 14. Étoiles : 0. Licence : MIT
- Langages : C++ 87%, CMake 8%, Python 5%



## Pourquoi mon téléchargement est-il lent ?

La Switch en dit peu sur son propre réseau : quelques barres de signal et un test sommaire. Si vous déplacez votre routeur, changez de canal ou ajoutez un point d'accès maillé, vous voulez savoir si ça a aidé. switch-wifi donne à la console un petit tableau de bord pour ça.

Il a cinq onglets : Connexion (type de lien, nom du réseau, adresses, signal), Wi-Fi (réseaux enregistrés et canaux permis), Benchmark (la mesure), Bluetooth et About, qui peut enregistrer un rapport texte.

## Un chiffre honnête ou rien

La règle de conception : chaque chiffre dit d'où il vient, et un chiffre que la console ne peut pas fournir est marqué non disponible.

| Vous voyez | Ça vient de | Ce que ça veut dire |
| --- | --- | --- |
| Barres de signal | Le service réseau de la console | Sa propre estimation de 0 à 3 |
| Signal en dBm | Un ancien service radio | Seulement avec un micrologiciel qui l'offre encore |
| Latence et débit | Des transferts HTTPS avec libcurl | Tout le trajet jusqu'à un serveur, pas seulement la radio |
| Bruit radio, rapport signal sur bruit | Rien de vérifié | Affichés comme non disponibles |
| Réseaux voisins | Pas encore décodés | Le calcul existe, pas le balayage |

Un résultat de 200 Mbit/s veut donc dire que 200 Mbit/s sont arrivés à travers votre routeur, votre fournisseur et le serveur. Pour juger seulement le Wi-Fi, la documentation suggère de tester contre un serveur branché par câble à votre réseau.

## Ce que fait une mesure

**Lancer une mesure**

```text
actors: Vous | Onglet de mesure | Moteur de test | Serveur de débit
Vous -> Onglet de mesure: Démarrer
Onglet de mesure -> Moteur de test: En tâche de fond
Moteur de test -> Serveur de débit: 8 requêtes vides, une à la fois
Serveur de débit --> Moteur de test: Premier octet de chaque réponse
Moteur de test -> Serveur de débit: Télécharge 25 Mo
Serveur de débit --> Moteur de test: Données comptées puis jetées
Moteur de test -> Serveur de débit: Envoie 10 Mo de zéros
Moteur de test --> Onglet de mesure: Latence, gigue, débits
Onglet de mesure --> Vous: Chiffres et courbes d'historique
```

Le serveur par défaut est le test de débit de Cloudflare. Il voit votre adresse publique, comme n'importe quel site. Rien de votre carte SD n'est envoyé ; l'envoi est un bloc de zéros créé en mémoire. Les adresses sont des réglages dans le code, donc utiliser votre propre serveur demande de recompiler.

## Huit échantillons, trois histoires

Une seule mesure ment facilement. Supposons que les huit allers-retours prennent 20, 22, 21, 60, 23, 22, 21 et 22 ms. La moyenne est d'environ 26 ms, tirée vers le haut par une mauvaise sonde. La médiane est de 22 ms : ce qu'on obtient d'habitude. Le 95e centile est d'environ 47 ms : jusqu'où va le côté lent. La gigue, l'écart moyen d'une sonde à la suivante, est d'environ 12 ms.

Tirez une barre vers le haut ou le bas, ou utilisez les flèches du clavier. Pouvez-vous faire mentir la médiane ?

Une réponse lente sur huit déplace la moyenne et laisse la médiane tranquille. Il en faut quatre pour déplacer la médiane. Le graphique d'historique de l'application ne garde que la médiane : un bref hoquet paraît dans le P95 et la gigue, pas sur le graphique.

[include/switch_wifi/core/metrics.hpp](https://github.com/antoinebou12/switch-wifi/blob/8ff883f6925c37b14b9683f8b933a9403654d08d/include/switch_wifi/core/metrics.hpp#L187-L213)

```cpp
inline double percentile(std::vector<double> values, double p) {
    if (values.empty()) return 0.0;
    std::sort(values.begin(), values.end());
    const double clamped = std::max(0.0, std::min(1.0, p));
    const double index = clamped * static_cast<double>(values.size() - 1);
    const auto lower = static_cast<std::size_t>(std::floor(index));
    const auto upper = static_cast<std::size_t>(std::ceil(index));
    if (lower == upper) return values[lower];
    const double fraction = index - static_cast<double>(lower);
    return values[lower] + (values[upper] - values[lower]) * fraction;
}

inline LatencyStats summarizeLatencySamples(const std::vector<double>& samples) {
    LatencyStats stats;
    if (samples.empty()) return stats;
    stats.samples = samples.size();
    stats.minimumMs = *std::min_element(samples.begin(), samples.end());
    stats.averageMs = std::accumulate(samples.begin(), samples.end(), 0.0) / static_cast<double>(samples.size());
    stats.medianMs = percentile(samples, 0.5);
    stats.p95Ms = percentile(samples, 0.95);
    if (samples.size() > 1) {
        double deltaSum = 0.0;
        for (std::size_t i = 1; i < samples.size(); ++i) deltaSum += std::abs(samples[i] - samples[i - 1]);
        stats.jitterMs = deltaSum / static_cast<double>(samples.size() - 1);
    }
    return stats;
}
```

- Lignes 3 : On trie une copie, pour garder l'ordre de l'appelant.
- Lignes 5-10 : Un centile tombe souvent entre deux échantillons : on mélange les deux voisins.
- Lignes 18-20 : La médiane est le 50e centile, le P95 le 95e.
- Lignes 21-25 : La gigue parcourt les échantillons dans l'ordre d'arrivée, non triés, et fait la moyenne des sauts.

Ce fichier ne dépend en rien de la console. Il est donc testé sur un ordinateur ordinaire, y compris avec des détecteurs d'erreurs mémoire et de comportement indéfini.

## Déplacer le routeur a-t-il aidé ?

L'application existe pour cette question, et un seul essai ne peut pas y répondre. Les notes de mesure du projet proposent un petit protocole :

1. Laisser la console au même endroit, et noter si elle est sur son socle.
2. Lancer la mesure trois fois. Garder la médiane de chaque chiffre.
3. Changer une seule chose : la place du routeur, le canal, ou 2,4 contre 5 GHz.
4. Refaire trois mesures et comparer les médianes entre elles.

Si votre micrologiciel donne un signal en dBm, l'application y met aussi un mot. L'échelle est négative : plus on approche de zéro, plus c'est fort.

| Signal | L'application dit |
| --- | --- |
| -50 dBm ou mieux | Excellent |
| -51 à -60 | Good (bon) |
| -61 à -70 | Fair (moyen) |
| Sous -70 | Poor (faible) |

Un signal plus fort avec le même débit est aussi une réponse utile : ce n'était pas le Wi-Fi qui vous ralentissait.

## Les couches

*Schéma : Les écrans n'appellent jamais la console directement. Les calculs du noyau ne contiennent aucun code de console.*

Garder les services de la console derrière une petite couche rapporte quand le micrologiciel change. Quand une structure de données du système n'est pas comprise, le projet ne devine pas ses champs. C'est pourquoi le balayage des réseaux voisins est remis à plus tard.

L'onglet Bluetooth suit la même règle. Il montre l'état de la radio et le nombre d'appareils connectés ou connus, avec un micrologiciel qui le signale. Un balayage ne démarre qu'à votre demande, dure un temps limité et rend au plus dix adresses, parce que le reste de chaque annonce n'est pas décodé.

## Le lancer et le compiler

Sur une Switch qui exécute déjà du homebrew, copiez `switch-wifi.nro` d'une version publiée sur la carte SD et ouvrez-le depuis le Homebrew Menu. Lancez-le avec toute la mémoire pour des résultats plus stables, et gardez la console au même endroit d'une mesure à l'autre.

Pour le compiler, le README utilise le conteneur officiel de devkitPro. Je n'ai pas lancé ces commandes.

```bash
git clone --recursive https://github.com/antoinebou12/switch-wifi.git
cd switch-wifi
docker run --rm -v "$PWD:/work" -w /work devkitpro/devkita64:latest bash -lc \
  'cmake -S . -B build-switch -DPLATFORM_SWITCH=ON -DUSE_GLFW=ON -DCMAKE_BUILD_TYPE=Release && cmake --build build-switch --target switch-wifi.nro --parallel'
```

Les constructions automatiques compilent aussi avec la version de développement la plus récente de libnx, la bibliothèque de la console, pour repérer tôt les bris. Compiler n'est pas tester sur une console, et les notes de compatibilité gardent les deux séparés.

## Les accès demandés

| Il lit | À savoir |
| --- | --- |
| L'état et les adresses du réseau | Affichés à l'écran |
| Les noms et types de sécurité des réseaux enregistrés | Les mots de passe ne sont jamais affichés ni exportés |
| L'état Bluetooth et les appareils proches | Le balayage écoute seulement ; il ne jumelle ni ne déconnecte rien |
| La carte SD | Le rapport est enregistré sous `switch-wifi-diagnostics.txt` |

Le rapport contient le nom de votre réseau et vos adresses. Relisez-le avant de l'envoyer à qui que ce soit.


