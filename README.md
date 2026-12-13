# Studio FM-1

Une page web qui transforme un **M-VAVE FM-1** sous firmware **[SLOOP](https://github.com/isod89/sloop-fm1)** en petit studio, joué avec un **Akai MPK mini mk3** et un **SMC-PAD**. Tout passe par le navigateur (Web MIDI) : rien à installer, aucun câble entre les appareils.

**Essayer en ligne : https://jamesinvaderbdx.github.io/studio-fm1/** (Chrome ou Edge, sur ordinateur ou Android ; aucun serveur à lancer).

*English summary at the bottom.*

## Ce que ça fait

- **Joue le FM-1 depuis le MPK mini** : les touches vont sur la piste choisie (1, 2, 3 ou batterie), avec l'octave et la vélocité ; les pads jouent la batterie ; joystick, sustain et pitch bend sont transmis.
- **Montre tout** : les trois appareils sont dessinés à l'écran, et chaque touche, pad ou potard s'allume quand on le touche. Un écran flottant affiche ce que le potard tourné règle et sa valeur.
- **Tempo au potard** : la page envoie l'horloge MIDI au FM-1. Le potard K3 du MPK règle le tempo de 40 à 240 BPM.
- **Sections au pad** : sur le SMC-PAD, un appui sur Section A à D la joue (à la mesure suivante), et un appui maintenu y range la boucle en cours, même pendant la lecture.
- **Studio FM-1** (la grille, toujours là ; le bouton « Grille » cache la grille pour laisser de la place) : un enregistreur en grille (16, 32 ou 64 pas, 3 pistes et une batterie), en direct ou pas à pas, avec copier-coller. Il suit le tempo, et chaque section garde sa propre grille.
- **Potards du SMC-PAD** : la banque 1 règle le son de la piste jouée (filtre, résonance, réverb, écho, enveloppe, volume) ; la banque 2 est un petit mixeur (volume et réverb de chaque piste).
- **Sampleur** : 8 pads qui enregistrent le son du FM-1 (il arrive par l'USB comme une entrée audio, « Felucca ») et le rejouent sur la sortie son de l'appareil. Silence coupé au début et à la fin, samples gardés dans le navigateur ; les pads se jouent au doigt ou, via « Apprendre MIDI », depuis le SMC-PAD ou le MPK. Le bouton **→FM** sous un pad envoie le sample dans un emplacement du FM-1 (USR1 à USR4, ~7 s, protocole SysEx de SLOOP) : il se joue alors depuis le FM-1 (piste en moteur SAMPLE), par sa sortie. Le bouton **Pant Hoot** charge les 4 phases d'un pant hoot de chimpanzé (introduction, montée, climax, descente, fichiers dans `sons/pant-hoot/`) sur les pads 1 à 4. Le bouton **📂 Parcourir** sous chaque pad y charge un fichier son de l'appareil (wav, mp3, ogg, m4a, flac… tout ce que le navigateur sait lire, 20 s au plus) : il se joue et part vers le FM-1 comme un enregistrement, son nom s'affiche sur le pad.
- **Mixeur** (bouton dans Modes, ouvre aussi le Sampleur) : joue le sample d'un pad avec sa propre découpe (début et fin glissés sur la forme d'onde), en boucle ou une fois, avec la hauteur (±24 demi-tons, la vitesse change avec, comme une bande) et un filtre (passe-bas, passe-haut, passe-bande, fréquence et résonance). Il le mixe avec le FM-1 (l'entrée du Sampleur) et les pads, un volume pour chacun. **● Enregistrer le mix** enregistre le tout et le télécharge en WAV stéréo 16 bits (20 min au plus). « Calage » retarde le sample et les pads dans le fichier, pour compenser le léger retard du FM-1 qui arrive par l'USB. « Écouter le FM-1 ici » le fait aussi sortir par la page (coupé par défaut, le FM-1 a son haut-parleur). Les réglages sont gardés.
- **Apprendre MIDI** : n'importe quel bouton ou pad d'un contrôleur peut appuyer sur un bouton de la page.
- **Rock** (bouton « Rock ») : 14 sons saturés (guitares, leads, grosses basses) installés d'un clic dans les presets utilisateur du FM-1 (SLOOP 2.6+, lecture arrêtée), essayés sur la piste du MPK (accords de quinte pour les guitares), et 7 rythmes de batterie rock / metal pour la grille (double pédale, galop, blast beat…).
- **Écrans du son** (`ecrans.html`, `spectre.html`) : oscilloscope, enveloppe, spectre et spectrogramme du son du FM-1. `fond.html` est un fond d'écran animé qui réagit au son.

## Pourquoi passer par le PC

Les trois appareils sont branchés en USB sur l'ordinateur, et la page fait le lien entre eux. Ça permet de changer ce que fait chaque bouton sans toucher aux réglages des appareils, de tout voir à l'écran, et d'ajouter ce que les appareils ne savent pas faire seuls (horloge, grille, sections au pad).

```
MPK mini ──USB──┐                         ┌──> FM-1 : notes, potards, horloge, sections (SysEx)
                ├──> navigateur : la page ─┤
SMC-PAD ───USB──┘                         └──> écran : dessins, grille, valeurs
FM-1 ──────USB──> ordinateur : son (carte son USB) + ses notes (pour les allumer à l'écran)
```

## Installation

Le plus simple : ouvrir la version en ligne ci-dessus. Pour la faire tourner chez soi :

1. Brancher le FM-1, le MPK mini et le SMC-PAD en USB.
2. Dans ce dossier, lancer un petit serveur web :
   ```
   python -m http.server 8790
   ```
3. Ouvrir **http://127.0.0.1:8790/** dans **Chrome** ou **Edge** (Firefox n'a pas Web MIDI avec SysEx). Pour une fenêtre sans barre : `chrome --app=http://127.0.0.1:8790/`.
4. Autoriser l'accès aux appareils MIDI, **SysEx compris** (les sections en ont besoin).

La page trouve les appareils à leur nom (`FM-1`, `Felucca` ou `SLOOP` ; `MPK` ; `SMC-PAD`) et retient les choix.

### Réglages du FM-1 (firmware SLOOP)

- **GLO › SYSTEM › SYNC = USB** et **CLOCK OUT = off** : le FM-1 suit le tempo de la page.
- **GLO › MIDI 2 › IN = NOTES** : sinon le FM-1 ignore les notes USB.
- **Canaux MIDI** : la page envoie la piste 1 sur le canal 1, la piste 2 sur le 2, la piste 3 sur le 3 et la batterie sur le 10. Régler les canaux du FM-1 pareil.
- Si les pads Section du SMC-PAD ont été appris dans l'éditeur web SLOOP, les y oublier : sinon l'éditeur charge la section avant que la page puisse ranger la boucle.

### Réglages du MPK mini

- Le bouton **CC** doit être éteint (sinon les pads envoient des CC ; la page le signale).
- Pads sur le canal 10. K3 envoie le CC72.

## Commandes

| Appareil | Contrôle | Effet |
|---|---|---|
| MPK mini | touches | piste choisie (touches 1 à 4 du clavier de l'ordinateur pour changer, flèches pour l'octave) |
| MPK mini | pads | batterie du FM-1 |
| MPK mini | K3 | tempo |
| SMC-PAD | pads 1 à 4 | Section A à D : appui = jouer, maintenu 0,6 s = ranger la boucle |
| SMC-PAD | pads 13 à 16 | piste jouée par le MPK |
| SMC-PAD | potards, banque 1 | son de la piste : filtre, résonance, réverb, écho, attaque, decay, release, volume |
| SMC-PAD | potards, banque 2 | volume puis réverb de chaque piste |
| Ordinateur | A | afficher / cacher la grille du Studio FM-1 |
| Ordinateur | Échap | tout couper |
| Ordinateur | Espace | lecture / pause de la grille |

Les pads 5 à 12 du SMC-PAD (scènes, effets) sont prévus pour être appris dans l'éditeur web SLOOP.

## Comment ça marche

- **Horloge** : SLOOP n'a pas de CC de tempo, mais suit une horloge MIDI externe. La page envoie 24 impulsions par noire, horodatées à l'avance et cadencées par un *worker* pour rester régulières même quand la fenêtre est cachée. Pas de START ni de STOP : le FM-1 prend seulement la vitesse.
- **Sections** : la page parle au FM-1 avec le protocole SysEx de l'éditeur SLOOP (`F0 7D 46 4C <cmd> ... F7`). Elle appuie à sa place sur les touches du calque SAVE (commande LIVE 77), comme sur le panneau : touches 1 à 4 pour jouer, 5 à 8 pour ranger. Pour une section déjà remplie, le FM-1 demande un second appui dans les 3 secondes : la page interroge d'abord la section (commande PROJECT 9) et appuie deux fois si besoin.
- **Grille** : elle est jouée par la page, pas par le FM-1. Chaque section en garde donc une copie dans le navigateur.
- **Mémoire** : réglages, grille et liens appris restent dans le navigateur (localStorage). La page se recharge seule quand `index.html` change sur le disque.

## Avec d'autres appareils

- **Autre clavier MIDI** : oui, il suffit de le choisir comme entrée. Seuls le tempo (CC72) et le joystick (CC1) suivent les numéros du MPK.
- **Autre synthé que le FM-1** : les notes, les CC courants et l'horloge marchent sur la plupart des synthés ; les sections sont propres à SLOOP.
- **Autre contrôleur que le SMC-PAD** : ses notes et CC sont écrits dans la page, il faut les adapter (ou passer par « Apprendre MIDI » pour les boutons de la page).
- Les dessins restent ceux de ces trois appareils.

## Crédits

- Firmware et protocole SysEx : [SLOOP pour le FM-1](https://github.com/isod89/sloop-fm1) par isod89.
- FM-1 est un produit M-VAVE, MPK mini un produit Akai Professional. Ce projet n'est lié à aucune de ces marques.

## Licence

MIT, voir [LICENSE](LICENSE).

---

## English summary

A browser page (Web MIDI, no install) that turns an **M-VAVE FM-1** running the **[SLOOP](https://github.com/isod89/sloop-fm1)** firmware into a small studio, played with an **Akai MPK mini mk3** and a **SMC-PAD**. All three devices plug into the computer over USB; the page routes between them and draws them on screen.

Features: MPK keys and pads play the FM-1 tracks and drums; the page is the FM-1's MIDI clock (MPK knob K3 = tempo, 40 to 240 BPM); SMC-PAD pads 1 to 4 play sections A to D on tap and store the current loop on hold (SysEx, works while playing); a step grid recorder ("Studio FM-1"); SMC-PAD knobs for sound and a small mixer; MIDI learn for the page's buttons; oscilloscope, spectrum and spectrogram pages.

Try it online at https://jamesinvaderbdx.github.io/studio-fm1/ (Chrome or Edge, desktop or Android), or run `python -m http.server 8790` in this folder and open http://127.0.0.1:8790/ in Chrome or Edge, allowing MIDI with SysEx. On the FM-1 set GLO › SYSTEM › SYNC = USB, CLOCK OUT off, GLO › MIDI 2 › IN = NOTES, and track channels 1, 2, 3 and 10 (drums). The interface is in French.
