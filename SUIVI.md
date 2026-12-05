# Suivi — Studio FM-1

## 2026-12-05 (après-midi) — Plein écran et SMC-PAD en Bluetooth
- Manifest + icônes : « Ajouter à l'écran d'accueil » dans Chrome ouvre la page en plein écran (fusionné, PR 1).
- Bouton « SMC-PAD Bluetooth » : relie le pad par Web Bluetooth (BLE-MIDI) et le rebranche tout seul s'il se déconnecte (1 s, 2 s… puis toutes les 10 s, et dès qu'on revient sur la page). Ignoré si le SMC-PAD est aussi vu en USB. Décodage testé, pas encore sur la tablette.
- Prochaine étape : essayer sur la tablette (oublier d'abord le SMC-PAD dans le Bluetooth d'Android ou l'appli MIDI BLE, sinon il est déjà pris).

## 2026-12-05 — Passage sur Android (Galaxy Tab S10 Ultra, Chrome)
- La page marche sur la tablette : MPK, SMC-PAD et FM-1 détectés une fois le matériel en ordre.
- Le FM-1 apparaît sous le nom « Felucca » (déjà reconnu par la page).
- Android proposait de « formater une clé USB » : le FM-1 avait démarré en mode secours/mise à jour. L'allumer sans toucher aux boutons.
- Hub USB : un des deux hubs faisait tout décrocher dès que le FM-1 se branchait. Avec l'autre hub (alimenté), tout tient : FM-1, MPK et transport marchent comme sur PC.
- Correctif page (mis en ligne sur main) : quand un appareil décroche puis revient, la page reprend le FM-1 et le MPK au lieu de rester sur le SMC-PAD (avant, le remplaçant était retenu pour de bon).
- Le bouton ▶ de lecture n'existe qu'en Mode Aaron (normal).

- Son : le FM-1 arrive dans la tablette comme une entrée USB, Android ne le renvoie pas aux haut-parleurs. Écoute sur la sortie casque du FM-1 (enceinte filaire, pas Bluetooth).
- Samples : on teste d'abord Koala Sampler à côté de la page ; un sampler dans la page viendra seulement si besoin.
- Prise casque du FM-1 : rien n'en sort, l'enceinte continue de jouer (cause inconnue, laissé de côté). Pistes : casque avec micro (fiche à 3 bagues, cf. SLOOP issue #68) ; HOME › AUDIO › USB AUDIO = FULL coupe l'enceinte, MASTER la laisse jouer. Le réglage SPEAKER LOWCUT ne fait que couper les basses.
- Sampleur ajouté dans la page (bouton « Sampleur ») : 8 pads, ● enregistre / arrête, pad = jouer, ✕ = effacer, entrée Felucca choisie seule, samples gardés (IndexedDB). Testé avec une fausse entrée audio, pas encore sur la tablette.

## Prochaine étape
- Essayer le sampleur sur la tablette (entrée Felucca, où sort le son, retard). Ensuite : le caler sur la grille du Mode Aaron ?
- Plus rien de bloquant. Idées : Suppr sans clavier, mise en page tablette, veille de l'écran (Wake Lock).
