# Suivi — Studio FM-1

## 2026-12-06 — Sampleur sur la tablette
- Micro Jabra (casque Bluetooth, puis sa clé Jabra Link en USB sur adaptateur) : n'apparaît pas dans Chrome, toujours « Par défaut » et « Speakerphone » seulement. Le Jabra en Bluetooth prend aussi la sortie son d'Android.
- **Réglage qui marche (FM-1 + micro sans rien débrancher)** : Jabra connecté en Bluetooth direct, SANS sa clé USB Jabra Link. Dans le sampleur, « Speakerphone » = FM-1, « Bluetooth headset » = Jabra. Avec la clé branchée, toutes les entrées donnent le Jabra et le FM-1 n'est plus entendu. Micro faible : bouton « Gain auto » (à couper pour le FM-1).
- Normalisation : chaque enregistrement est monté pour que sa crête soit à -1 dB (au plus +40 dB) ; le micro Jabra (crête vers -20 dB) sort aussi fort que le FM-1.
- « USB audio » répondait OverconstrainedError : la page réessaie maintenant sans stéréo, et la liste des entrées se met à jour quand on branche ou débranche.
- Cause trouvée du « silence total » : l'appel vocal avec Claude sur la tablette occupe le micro, Android ne donne que du silence à Chrome. Appel passé sur le téléphone : « Speakerphone » entend la voix. Faire les appels vocaux sur un autre appareil que la tablette quand on sample.
- Bande Sampleur : ligne d'état (son, entrée, traitement, niveau, erreur) ajoutée, et bouton ⟳ Recharger dans l'en-tête (plein écran : ni F5 ni menu).
- Midi : avec FM-1 et clé Jabra branchés, la barre de niveau ne bougeait ni sur « Par défaut » ni sur « Speakerphone » (ni voix, ni FM-1). Correctif : le son de la page est relancé après la demande d'autorisation du micro (et à chaque appui dans la bande Sampleur), et la ligne d'état dit ce que la page voit (son en marche ou non, entrée ouverte ou muette, fréquence, canaux). À vérifier sur la tablette.
- Pilotage de la tablette depuis le PC : RustDesk en IP directe (192.168.1.199), « Accès IP direct » et « Contrôle de la saisie » activés côté tablette. Le RustDesk du PC a son serveur d'ID sur 127.0.0.1, donc la connexion par ID ne marche pas. Mobile connecté : la fenêtre miroir ne peut pas être autorisée au contrôle par Claude.
- Chrome sur Android ne propose que deux entrées : « Par défaut » et « Speakerphone ». Pas de « Felucca » dans la liste.
- Avec le FM-1 branché en USB, « Speakerphone » entend le FM-1 mais pas la voix : Android prend l'entrée USB à la place du micro intégré. Le micro de la tablette n'est donc pas utilisable en même temps que le FM-1.
- FM-1 débranché : « Speakerphone » redevient le micro intégré, la voix s'enregistre sur un pad et se rejoue (testé sur la tablette). Méthode : débrancher le FM-1, sampler la voix, rebrancher (les samples restent gardés).
- PR 7 (fusionnée) : « rien entendu » donne la durée captée, la crête et le seuil (ou « aucun son reçu »).
- PR 8 (fusionnée) : bouton « Gain auto » dans le sampleur, coupé par défaut (son brut pour le FM-1), gardé dans le navigateur ; seuil -60 dB quand il est actif, -46 dB sinon. Remplace le gain auto mis d'office par la PR 7. Testé dans le navigateur du PC (bouton, mémorisation), pas encore sur la tablette.

## 2026-12-05 (après-midi) — Plein écran et SMC-PAD en Bluetooth
- Manifest + icônes : « Ajouter à l'écran d'accueil » dans Chrome ouvre la page en plein écran (fusionné, PR 1).
- Bouton « SMC-PAD Bluetooth » : relie le pad par Web Bluetooth (BLE-MIDI) et le rebranche tout seul s'il se déconnecte (1 s, 2 s… puis toutes les 10 s, et dès qu'on revient sur la page). Ignoré si le SMC-PAD est aussi vu en USB. Décodage testé, pas encore sur la tablette.
- Bluetooth testé sur la tablette : marche, et se rebranche tout seul. Piège : Chrome doit avoir l'autorisation Android « Appareils à proximité », sinon le pad n'apparaît pas dans la liste.
- Grille du Mode Aaron au doigt : glisser sur une ligne = choisir des pas ; appui long (0,5 s) sur le nom d'une ligne = toute la ligne ; appui long sur un pas = où coller (le clic droit du doigt). Testé avec un doigt simulé, pas encore sur la tablette.
- Bouton « ↶ Annuler » (et Ctrl+Z) dans le Mode Aaron : défait la dernière modification de la grille (clic sur un pas, collage, effacement, section rappelée…), jusqu'à 50 retours. Une prise enregistrée en direct (notes à moins de 2 s d'écart) s'annule d'un coup. L'historique repart à zéro quand on recharge la page.
- Bouton « Effacer la sélection » (et Suppr quand des pas sont choisis) : vide seulement les pas choisis, pas toute la grille.
- Morceaux (Mode Aaron) : Enregistrer / Ouvrir / ✕ sous un nom (grille + tempo + sections A à D, dans le navigateur) ; ⤓ Fichier télécharge le morceau en .json, ⤒ Charger le rouvre (autre appareil, sauvegarde). Les samples du Sampleur ne sont pas dans le morceau. Rappel : la grille en cours était déjà gardée au rechargement.
- Boutons du Mode Aaron rangés en 3 groupes de couleur : Lecture (vert), Modifier (bleu), Morceau (violet).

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
- En-tête (06/12) : rangé en barres de couleur comme le Mode Aaron (Appareils cyan, Jeu or, Modes violet, Système rouge), messages sur de petits écrans verts (dernier message à droite avec une LED, octave, tempo, état du sampleur), voyants en LED lumineuses.
- Graphisme (06/12) : fond aurore animé, titres et boutons actifs aux couleurs irisées qui défilent, boutons en relief qui s'enfoncent, cases de la grille creusées et notes allumées (halo), curseur de lecture qui pulse, pads du sampleur brillants qui flashent. Aucune taille changée. Animations coupées si Android demande « réduire les animations ».
- Mode Aaron (06/12) : une ligne par piste (les mesures côte à côte, plus empilées), grille dans une fenêtre fixe qui défile dans les deux sens, la fenêtre suit le curseur (lecture ou pas à pas), noms des pistes collés à gauche. En allongeant (16 → 32/64), la page propose de recopier la batterie sur les pas ajoutés. Page : défilement possible si elle dépasse l'écran. À vérifier sur la tablette.
- **Slots USR « vides » : faux problème** (06/12). Les « U01…U32 EMPTY » de SAVE → USER sont les 32 presets de sons, pas les samples. Le FM-1 n'affiche jamais le contenu d'un slot sample (juste USR1-4 dans SET). Chemin qui marche : SAVE → PRESETS, KNOB 1 = GRAND PNO (un son en moteur SAMPLE) ; HOME ; EDIT une fois → page SET, KNOB 1 = USRn. Confirmé : le sample joue.
- **Sample envoyé et joué sur le vrai FM-1 : ça marche** (06/12). Jouer : SAVE → PRESETS → KNOB 2 = SAMPLE ; EDIT 1 : KNOB 1 SET = USRn, KNOB 2 TUNE 0, KNOB 3 BITS sans réduction, KNOB 4 LOOP OFF ; EDIT 2 : DRV à 0 ; do4 = hauteur d'origine.
- Son du FM-1 dégradé pendant l'enregistrement par la tablette : redevenu normal (06/12), sans réglage. Si ça revient : HOME → AUDIO → USB RATE = 48 KHZ.
- Samples → FM-1 : FAIT (bouton « →FM » sous chaque pad : choisir USR1-4, l'emplacement est remplacé). Format vérifié octet pour octet contre sampleio.py de SLOOP, envoi testé contre un FM-1 simulé ; pas encore sur le vrai FM-1. Sur le FM-1 : piste en moteur SAMPLE, SET = USRn, do4 = hauteur d'origine. Détails : : Android envoie tout le son de la page dans le casque Bluetooth quand il est connecté, donc les samples doivent sortir du FM-1. Protocole SLOOP : SMP_BEGIN (11) / SMP_WRITE (12, blocs de 256 octets pack7, offset ≥ 512) / SMP_END (13, en-tête 480 octets « FSMP », zones, CRC-32) / SMP_INFO (15). 4 emplacements USR1-4 de 80 Kio (~7,4 s), mono 22050 Hz IMA ADPCM 4 bits. Référence : tools/fm1_sample_upload.py du dépôt SLOOP. Joué sur le FM-1 par une piste en moteur SAMPLE (USR1-4) ou en kit batterie. Points flous : arrêter la lecture pendant l'envoi ? (rc 3).
- Écran du FM-1 sur la page (06/12) : dans le dessin du FM-1 (toucher = grand écran au milieu, toucher = fermer). Affiche lecture/arrêt, BPM, section (A→B), piste choisie, moteur et son, le réglage touché sur le FM-1 (nom + valeur, s'éteint après 2,5 s), et pour les 4 pistes le pas en cours, le niveau, M/S. Protocole : WATCH (22) + pushes CHANGED (23) / RELOAD (24), DESC (5), TRACK (27), NAMES (10), LIVE op 0 (77) 8 fois/s ; coupé pendant un envoi de sample. Testé contre un FM-1 simulé, pas encore sur le vrai.
- Sampleur : commutation FM-1 / Jabra réglée (voir 2026-12-06). « Speakerphone » = le FM-1 tant qu'il est branché. Vérifier sur la tablette : « Gain auto » coupé, sampler le FM-1. Micro avec le FM-1 branché : pas possible dans Chrome ; pistes non testées : couper l'audio USB du FM-1 (SLOOP), micro Bluetooth, Koala Sampler. Ensuite : le caler sur la grille du Mode Aaron ?
- Plus rien de bloquant. Idées : Suppr sans clavier, mise en page tablette, veille de l'écran (Wake Lock).
