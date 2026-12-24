# hass_renpho : les mesures d'une balance dans Home Assistant

> Une intégration Home Assistant qui va chercher les mesures d'une balance Renpho dans le nuage du fabricant et les affiche comme capteurs.

- Page HTML: https://antoineboucher.info/CV/blog/fr/projects/notes/hass-renpho/
- Langue: fr
- Traduction (en): https://antoineboucher.info/CV/blog/projects/notes/hass-renpho/index.md
- Publié: 2026-10-23
- Mis à jour: 2026-12-24
- Auteur: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Dépôt: https://github.com/antoinebou12/hass_renpho
- Créé: 2023-09-05. Dernière activité: 2026-06-08. Fork de neilzilla/hass-renpho
- Commits : 262. Étoiles : 14. Licence : -
- Langages : Python 100%



## Pourquoi ce projet

Une balance Renpho envoie votre pesée au téléphone, et le téléphone l'envoie aux serveurs de Renpho. Les chiffres restent alors dans l'application du fabricant. Home Assistant, le logiciel que bien des gens utilisent pour gérer leur maison connectée, ne les voit pas.

Cette intégration va les chercher. Elle se connecte au même nuage que l'application, demande vos dernières mesures et fait de chacune un capteur. Un capteur peut être tracé sur des mois, affiché sur une tablette au mur ou utilisé dans une automatisation.

## À qui revient quoi

L'intégration vient de [neilzilla/hass-renpho](https://github.com/neilzilla/hass-renpho), comme la rétro-ingénierie de l'API de l'application que son auteur raconte sur son blogue. Je travaille à partir d'un fork. J'y figure comme responsable du code, la plupart des commits du fork sont les miens et une bonne partie de ce travail est retournée en amont par des pull requests fusionnées. Ma part touche entre autres l'écran de configuration, l'option de mandataire, la solution de repli quand Renpho ne renvoie aucun usager de balance et la petite API web qui sert à tester un compte.

## Ce qui marche, et ce qui peut ne pas marcher

À lire avant d'installer. L'intégration parle à l'API de l'**ancienne** application Renpho, pas à Renpho Health. Le README le dit, et signale aussi des rapports selon lesquels elle ne fonctionnerait plus du tout. Je ne l'ai pas vérifiée contre le service réel pour cette page.

| Élément | Ce que fait le code |
| --- | --- |
| Configuration | Un écran dans Home Assistant, ou quelques lignes dans `configuration.yaml` |
| Mesures | Poids, IMC, masse grasse, eau, muscle, os, métabolisme de base, résistances et plus |
| Tours corporels | Valeurs et objectifs saisis dans l'application |
| Unités | Kilogrammes ou livres pour les masses |
| Comptes | Un compte Renpho et un usager de balance par Home Assistant |

Il y a 78 définitions de capteurs. Beaucoup restent vides, car une balance donnée n'en mesure qu'une partie. Ce sont les estimations d'un appareil grand public, pas des mesures médicales.

## De la pesée au capteur

Renpho n'envoie rien à Home Assistant. L'intégration doit demander, à intervalle régulier. C'est l'interrogation périodique : comme aller voir la boîte aux lettres toutes les quelques minutes parce que le facteur ne sonne jamais.

**Une configuration, puis une actualisation**

```text
actors: Vous | Home Assistant | Client Renpho | Nuage Renpho
Vous -> Home Assistant: Courriel, mot de passe, délai
Home Assistant -> Client Renpho: Vérifie ces identifiants
Client Renpho -> Nuage Renpho: Connexion, mot de passe chiffré
Nuage Renpho --> Client Renpho: Clé de session et numéro de compte
== À chaque actualisation
Home Assistant -> Client Renpho: Demande les dernières données
Client Renpho -> Nuage Renpho: Mesures, tours, objectifs
Nuage Renpho --> Client Renpho: Listes d'enregistrements
Client Renpho --> Home Assistant: Une valeur par capteur
```

La clé de session fonctionne comme un billet de vestiaire. On montre son mot de passe une fois, on reçoit un billet, puis on montre le billet. Quand Renpho répond que le billet n'est plus bon (statut `40302`), le client se reconnecte et recommence.

Essayez. Vous vous pesez à 7 h 08, vous enlevez vos souliers et vous vous pesez de nouveau une minute plus tard. Changez le délai et regardez quels nombres arrivent.

L'intégration ne garde que la pesée la plus récente de chaque réponse : deux pesées entre deux demandes n'en font donc plus qu'une. Un délai court attrape les deux et arrive à l'heure, mais il pose la question des milliers de fois par jour pour un nombre qui change une fois.

## Les pièces

*Schéma : Une seule classe cliente parle à Renpho. L'explorateur web est un autre programme avec sa propre copie de cette logique.*

Les intégrations de Home Assistant partagent d'habitude un objet, le coordinateur, qui va chercher les données une fois pour tous les capteurs. Sans lui, 78 capteurs appelleraient chacun le nuage. Ici, le coordinateur lance les trois requêtes et les capteurs lisent ce que le client a gardé en mémoire.

## La configuration pas à pas

*Schéma : Ce que fait l'écran de configuration avant d'enregistrer. Un mauvais mot de passe ou un mandataire mort l'arrête ici.*

## Demander à intervalle régulier

[custom_components/renpho/coordinator.py](https://github.com/antoinebou12/hass_renpho/blob/b38c9dfa5416e5c1d09619d963b7bfaac238494b/custom_components/renpho/coordinator.py#L39-L68)

```python
async def _async_update_data(self):
    """Fetch data from API."""
    try:
        if hasattr(asyncio, "timeout"):
            async with asyncio.timeout(self._refresh):
                await self.api.get_measurements()
                await self.api.list_girth()
                await self.api.list_girth_goal()
        else:
            import async_timeout

            async with async_timeout.timeout(self._refresh):
                await self.api.get_measurements()
                await self.api.list_girth()
                await self.api.list_girth_goal()

        if self.hass.data.get(CONF_USER_ID) is None and self.api.user_id is not None:
            self.hass.data[CONF_USER_ID] = self.api.user_id

        self._last_updated = datetime.now()
    except asyncio.TimeoutError:
        _LOGGER.error("Timeout error fetching data from Renpho API.")
        raise UpdateFailed("Timeout error occurred while fetching data.")
    except asyncio.CancelledError:
        _LOGGER.error("Task was cancelled, possibly during shutdown.")
        # Don't raise UpdateFailed for CancelledError as it's a normal part of operation
    except Exception as e:
        _LOGGER.error(f"Error fetching data from Renpho API: {e}")
        raise UpdateFailed(f"Error fetching data: {e}") from e
```

- Lignes 1 : Home Assistant appelle cette méthode chaque fois que le délai est écoulé.
- Lignes 3-8 : Les trois requêtes partagent une seule limite de temps, égale au délai. Un tour lent ne chevauche jamais le suivant.
- Lignes 10-16 : La même chose pour les versions de Python plus anciennes, sans `asyncio.timeout`.
- Lignes 18-19 : Retient le numéro de compte trouvé à la connexion, si vous n'en aviez pas donné.
- Lignes 22-24 : Un délai dépassé est signalé par `UpdateFailed`, le signal que Home Assistant comprend.
- Lignes 25-27 : L'arrêt de Home Assistant annule la tâche. Ce n'est pas une erreur qui mérite un état d'échec.

Un détail compte quand on débogue. `get_measurements` et les deux méthodes des tours attrapent leurs propres erreurs et ne renvoient rien. Une requête refusée laisse donc souvent une ligne au journal et des valeurs anciennes ou vides, plutôt qu'une actualisation en échec.

## Choisir la bonne mesure

Les tours corporels forment un historique, et un enregistrement ne remplit souvent que quelques champs. Une taille mesurée en mai et un bras mesuré en juin peuvent se trouver dans des enregistrements différents.

[custom_components/renpho/api_renpho.py](https://github.com/antoinebou12/hass_renpho/blob/b38c9dfa5416e5c1d09619d963b7bfaac238494b/custom_components/renpho/api_renpho.py#L692-L701)

```python
elif metric_type == METRIC_TYPE_GIRTH:
    if self._last_updated_girth is None or self.girth_info is None:
        await self.list_girth()
    if self.girth_info:
        valid_girths = sorted([g for g in self.girth_info if getattr(g, f"{metric}_value", 0) not in (None, 0.0)], key=lambda x: x.time_stamp, reverse=True)
        for girth in valid_girths:
            value = getattr(girth, f"{metric}_value", None)
            if value not in (None, 0.0):
                return value
        return None
```

- Lignes 2-3 : Va chercher la liste des tours seulement si rien n'est en mémoire.
- Lignes 5 : Garde les enregistrements où cette mesure est remplie, du plus récent au plus ancien. `neck` devient le champ `neck_value`.
- Lignes 6-9 : Renvoie la première vraie valeur. Ici, zéro veut dire « non mesuré », donc il est ignoré.
- Lignes 10 : Aucun enregistrement ne l'a : le capteur reste vide.

## Installer

Il faut une balance Renpho, un compte de l'ancienne application et Home Assistant. Le README passe par HACS, le magasin communautaire de modules, ou par une copie à la main :

```bash
git clone https://github.com/antoinebou12/hass_renpho
cp -r hass_renpho/custom_components/renpho <config_dir>/custom_components/
```

Redémarrez Home Assistant et ajoutez l'intégration Renpho dans ses réglages. La voie YAML fonctionne aussi :

```yaml
renpho:
  email: you@example.com
  password: !secret renpho_password
  refresh: 600

sensor:
  platform: renpho
```

Ces étapes viennent du README et du code ; je ne les ai pas exécutées pour cette page. `!secret` est une fonction normale de Home Assistant : le mot de passe va dans `secrets.yaml`, pas dans le fichier principal. Prenez un délai de plusieurs minutes. L'écran de configuration propose 60 secondes, l'exemple du README en met 600, et le code n'impose aucun minimum. Le README prévient qu'interroger trop souvent peut vous faire bloquer.

## Accès et vie privée

Ce sont des données de santé, alors regardons où elles vont.

| Il utilise | Pour | À savoir |
| --- | --- | --- |
| Courriel et mot de passe Renpho | La connexion | Le mot de passe est chiffré avec la clé publique de l'application avant l'envoi, par HTTPS. Home Assistant le conserve quand même |
| HTTPS sortant | `renpho.qnclouds.com` | Aucun port ouvert de votre côté |
| Mandataire facultatif | Les réseaux que Renpho rejette | Votre connexion passe par lui. Prenez-en un que vous contrôlez |
| `httpbin.org` | Tester le mandataire | Un site tiers, appelé en HTTP simple, sans vos identifiants |

Se connecter depuis Home Assistant déconnecte aussi l'application du téléphone.

Deux mises en garde tirées du code. L'étape de configuration écrit tout ce que vous avez saisi, mot de passe compris, dans le journal quand le mode débogage est actif : ne partagez pas ces journaux sans les nettoyer. Et la clé de session voyage dans l'adresse de chaque requête, une habitude héritée de l'API de l'application.

## L'API web pour les essais

Le dossier `api` est un programme FastAPI qui expose les mêmes appels à Renpho avec une page de documentation à `/docs`, pratique pour voir ce que renvoie votre compte. Il est hébergé sur Vercel et lié dans le README. Envoyer son mot de passe à une page hébergée, c'est faire confiance à qui l'exploite ; lancer sa propre copie est plus sûr.

Pour l'héberger, il faut `RSA_PRIVATE_KEY` et `RSA_PUBLIC_KEY` dans l'environnement : il peut émettre une clé d'accès qui contient courriel et mot de passe, chiffrés. Cette route reçoit les deux en paramètres d'adresse, que les serveurs web ont tendance à journaliser, et l'API accepte les appels de n'importe quelle origine web. Gardez votre copie privée. Le Dockerfile de ce dossier ne semble pas prêt : il copie un chemin absent de son contexte de construction et lance `unicorn` là où l'on attend `uvicorn`.

## Quand la configuration dit qu'elle ne peut pas se connecter

L'écran de configuration n'a qu'un message, « cannot connect », pour plusieurs problèmes différents. Le journal de Home Assistant est plus précis. Cherchez-y une de ces lignes :

| Dans le journal | Ce que ça veut dire | Quoi essayer |
| --- | --- | --- |
| `Email was not registered` | Renpho ne connaît pas cette adresse | Prendre celle de l'ancienne application Renpho. Un compte de la nouvelle application Renpho Health, c'est autre chose |
| `Bad Password or Internal Server Error` | Renpho donne la même réponse dans les deux cas | Retaper le mot de passe, puis attendre et réessayer |
| `Proxy check failed` | Le mandataire n'a pas répondu, et Renpho n'a jamais été interrogé | Essayer sans mandataire, ou corriger son adresse |
| `No users found` | La connexion a fonctionné, mais aucun profil n'est revenu | Ouvrir l'application du téléphone et vérifier que la balance a un profil |

Si la configuration réussit et que les capteurs se vident plus tard, commencez par le délai d'actualisation. Le README prévient que demander trop souvent peut vous faire bloquer.

## Ce qui reste ouvert

La feuille de route du README contient deux points : prendre en charge davantage du profil de l'usager et trouver comment éviter que Home Assistant déconnecte le téléphone. La grande question reste le passage à Renpho Health, que ce code ne prend pas en charge.


