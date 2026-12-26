# ESP32-7SEG : un décompte Wi-Fi sur quatre chiffres

> Un micrologiciel et une application Android qui font d'une carte ESP32 et d'un afficheur à quatre chiffres une minuterie commandée par Wi-Fi.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/esp32-7seg/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/esp32-7seg/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/ESP32-7SEG
- Créé: 2024-02-13. Dernière activité: 2026-12-16
- Commits : 30. Étoiles : 1. Licence : MIT
- Langages : Kotlin 58%, C++ 40%, C 2%



## Une minuterie qu'on règle de l'autre bout de la pièce

Une minuterie de cuisine oblige à se lever. Celle-ci reste là où tout le monde peut la lire, et on la démarre depuis son téléphone. Un ESP32, une petite carte peu coûteuse avec Wi-Fi intégré, pilote un afficheur à quatre chiffres comme ceux d'un réveil, en minutes et secondes.

La carte est son propre site web. Aucun service infonuagique, aucun compte.

![La page web servie par la carte, avec les boutons chronomètre, décompte et préréglages](https://antoineboucher.info/CV/blog/projects/notes/esp32-7seg/images/featured.png)

## Ce qu'elle fait, et ce qui est fragile

| Fonction | État dans le code |
| --- | --- |
| Première configuration Wi-Fi dans un navigateur | La carte ouvre son propre réseau et liste ceux des environs |
| Décompte et chronomètre | Roulent dans une tâche de fond, jusqu'à 99 minutes 59 secondes à l'écran |
| Mises à jour en direct | Envoyées aux navigateurs et à l'application par WebSocket |
| Application Android | Commandes natives, préréglages et notification |
| Pause | Suspend la minuterie ; « start » repart des valeurs envoyées, sans reprendre |
| Bluetooth | Une fonction de balayage existe, mais rien ne l'appelle |

Un avertissement franc : dans le code actuel, le traitement de la pause dans `web_server.cpp` utilise une variable jamais déclarée ; je m'attends donc à ce que la compilation échoue là tant qu'elle n'est pas ajoutée. Un `firmware.bin` compilé en février 2024 se trouve dans `firmware/v0.0.1.zip`.

## Démarrer un décompte

**Cinq minutes, depuis le téléphone**

```text
actors: Vous | Téléphone ou navigateur | ESP32 | Afficheur
Vous -> Téléphone ou navigateur: Choisit 5 minutes, démarre
Téléphone ou navigateur -> ESP32: `POST /timer-action`
ESP32 -> ESP32: Crée la tâche de minuterie
ESP32 --> Téléphone ou navigateur: « Timer started » par WebSocket
ESP32 -> Afficheur: Montre 5:00
ESP32 -> Afficheur: Une mise à jour par seconde
ESP32 --> Téléphone ou navigateur: Temps restant à chaque tic
```

## Les pièces

*Schéma : La page web et l'application Android utilisent les mêmes adresses HTTP : la carte n'a qu'une interface à entretenir.*

*Schéma : La vie prévue de la minuterie. L'arrêt la ramène toujours au départ.*

## De cinq minutes à cinq octets

L'afficheur ne sait rien du temps. Le micrologiciel transforme 5 minutes 0 seconde en un simple nombre, 500 (les minutes fois 100, plus les secondes), puis la bibliothèque Adafruit transforme chaque chiffre en un octet. Chaque bit de cet octet est une barre lumineuse. Choisissez un chiffre, ou composez votre propre forme :

Pour un décompte de cinq minutes, le premier envoi contient ces cinq valeurs :

| Position | Montre | Octet |
| --- | --- | --- |
| 0 | rien | `0x00` |
| 1 | 5 | `0x6D` |
| 2 | le deux-points | `0x02` |
| 3 | 0 | `0x3F` |
| 4 | 0 | `0x3F` |

Le premier chiffre reste éteint parce que 500 n'a que trois chiffres et que `print` n'ajoute pas de zéro devant. À 45 secondes de la fin, on lit `:45`, et à la toute fin un seul `0` après le deux-points. Pour obtenir `05:00`, le code devrait écrire les quatre chiffres un par un.

## Compter sans dériver

L'ESP32 fait tourner FreeRTOS, qui permet à plusieurs tâches de se relayer. La minuterie a la sienne, et le serveur web reste disponible pendant qu'elle compte.

[src/display.cpp](https://github.com/antoinebou12/ESP32-7SEG/blob/6cac20eed8dc6293d011a0c8a8341654e0870b80/src/display.cpp#L77-L92)

```cpp
unsigned long now = millis();
int elapsedTime = (now - startTime) / 1000;

switch (currentMode)
{
    case COUNTDOWN:
    {
        int remainingTime = max(setTimeSeconds - elapsedTime, 0);
        int remainingMinutes = remainingTime / 60;
        int remainingSeconds = remainingTime % 60;
        updateDisplay(remainingMinutes, remainingSeconds, callbacks->displayCallback);
        if (remainingTime <= 0)
        {
            stopTimeTask(callbacks->timerCallback);
        }
        break;
```

- Lignes 1-2 : `millis()` est le temps écoulé depuis l'allumage. La durée est calculée depuis le départ, donc un tic en retard ne s'accumule pas.
- Lignes 4-5 : La suite dépend du mode.
- Lignes 8-10 : Décompte : ce qui reste, jamais sous zéro, séparé en minutes et secondes.
- Lignes 11 : Écrit les chiffres et avertit les abonnés.
- Lignes 12-15 : À zéro, la tâche s'arrête elle-même.

Il y a une subtilité. S'arrêter « soi-même » supprime sur-le-champ la tâche en cours : les lignes qui effacent l'afficheur et remettent le mode à l'arrêt ne sont pas atteintes à la fin d'un décompte. Le dernier `0` reste allumé, et le programme croit encore qu'un décompte est en cours.

## Trouver le réseau

[src/main.cpp](https://github.com/antoinebou12/ESP32-7SEG/blob/6cac20eed8dc6293d011a0c8a8341654e0870b80/src/main.cpp#L17-L30)

```cpp
// Attempt to load saved WiFi credentials
String ssid, password;
if (loadWiFiCredentials(ssid, password)) {
    if (!connectToWiFi(ssid.c_str(), password.c_str())) {
        Serial.println("Failed to connect with saved credentials. Switching to AP mode.");
        setupWiFi();
    }
} else {
    Serial.println("No stored WiFi credentials found. Setting up as AP.");
    setupWiFi();
}

startClockDisplay();
setupWebServer();
```

- Lignes 3 : Lit le nom et le mot de passe du réseau gardés dans la NVS, la petite mémoire permanente de la carte.
- Lignes 4-7 : Les essaie. S'ils échouent, après un déménagement par exemple, la carte ouvre plutôt son propre réseau.
- Lignes 8-10 : Rien d'enregistré : premier démarrage, même repli.
- Lignes 13-14 : Ensuite seulement démarrent l'afficheur et le serveur web.

## La piloter depuis un script

La page web et l'application Android n'ont aucun accès spécial. Elles appellent de simples adresses sur la carte, et vous pouvez faire pareil :

| Adresse | Ce qu'elle fait |
| --- | --- |
| `GET /` | La page de commande, ou la page de réglage du Wi-Fi au premier démarrage |
| `POST /timer-action` | Démarre, arrête ou met en pause. Demande `action`, `mode`, `minutes` et `seconds` |
| `POST /update-display` | Affiche une durée sans compter |
| `GET /current-time` | Où en est la minuterie |
| `GET /device-info` | Force du signal, adresse, mémoire libre et modèle de puce |
| `GET /scan` | Les réseaux Wi-Fi à proximité |
| `POST /connect` | Rejoint un réseau, avec `ssid` et `password` |
| `POST /reset-wifi` | Oublie le réseau enregistré, sans demander de confirmation |
| `GET /docs` | La page d'aide de la carte |

Ceci lancerait un décompte de cinq minutes depuis un ordinateur. La commande est écrite d'après le code et je ne l'ai pas exécutée :

```bash
curl -X POST http://esptimer.local/timer-action \
  -d action=start -d mode=countdown -d minutes=5 -d seconds=0
```

Envoyez toujours les quatre champs, même pour arrêter. S'il en manque un, le code prépare le message « Missing parameters » et sort avant de l'envoyer : votre commande attend une réponse qui n'arrive jamais. Et tout mode autre que `stopwatch` compte comme un décompte, y compris une faute de frappe.

## La construire

Il faut une carte ESP32 (le README utilise une FireBeetle), un afficheur à 7 segments Adafruit avec module I2C, des fils et PlatformIO.

```bash
git clone https://github.com/antoinebou12/ESP32-7SEG.git
cd ESP32-7SEG
pio run --target upload
pio device monitor
```

Ce sont les commandes habituelles de PlatformIO appliquées au `platformio.ini` du projet ; je ne les ai pas exécutées. Au premier démarrage, rejoignez le réseau `ESPTimer` et ouvrez l'adresse affichée dans le moniteur série. Choisissez votre Wi-Fi, puis utilisez `http://esptimer.local`, le nom que la carte annonce sur votre réseau. Le dossier `android` s'ouvre dans Android Studio.

## Accès et prudence

| Quoi | Détail |
| --- | --- |
| Réseau de configuration ouvert | `ESPTimer` n'a pas de mot de passe. N'importe qui à proximité peut s'y joindre tant qu'il existe |
| Serveur web sur le port 80 | HTTP simple, sans connexion. Toute personne du réseau peut piloter la minuterie ou effacer les réglages Wi-Fi |
| Toute origine web permise | D'autres pages ouvertes dans votre navigateur peuvent appeler la carte |
| Mot de passe Wi-Fi enregistré | Gardé dans la NVS, sans chiffrement de la part de ce code |
| Permissions Android | Position et Wi-Fi (Android exige la position pour balayer les réseaux), internet et notifications |

Gardez-la sur un réseau domestique de confiance et ne redirigez jamais son port sur le routeur. Un réseau invité ou réservé aux objets connectés lui convient bien.


