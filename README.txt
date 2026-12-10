==========================================================================
                      PORTFOLIO PERSONNEL - PHOS.DEV
                           PROJET FINAL 2026
==========================================================================

--------------------------------------------------------------------------
1. PRESENTATION DU PROJET & INSTRUCTIONS D'UTILISATION
--------------------------------------------------------------------------
Ce projet est un portfolio professionnel responsive développé en HTML5, 
CSS3 moderne (Flexbox/Grid) et JavaScript Vanille (ES6+). Il met en valeur 
mes compétences de développeuse frontend et mes réalisations de projets.

Pour lancer et tester le site localement :
1. Téléchargez ou clonez le dossier "ProjetFinal_VOTRE_NOM_Prenom".
2. Naviguez dans le sous-dossier "/site".
3. Double-cliquez sur le fichier "index.html" pour l'ouvrir directement 
   dans n'importe quel navigateur web moderne (Chrome, Firefox, Edge, Safari).
4. Pour tester le comportement adaptatif (responsive), utilisez l'inspecteur 
   de fichiers (touche F12) et basculez en mode "Vue adaptative / Mobile".

--------------------------------------------------------------------------
2. ARCHITECTURE DU DOSSIER DE RENDU
--------------------------------------------------------------------------
ProjetFinal_VOTRE_NOM_Prenom/
├── wireframe/               -> Recherche et structure initiale (Stitch)
│   ├── prompts/             -> Fichiers textes des prompts V1 et V2
│   └── exports_stitch/      -> Captures d'écran des wireframes générés
├── figma/                   -> Lien ou fichiers de la maquette UI finale
├── site/                    -> Code source fonctionnel du site web
│   ├── index.html           -> Page d'accueil du portfolio
│   ├── about.html           -> Page À propos & Priorités d'intégration
│   ├── competences.html     -> Page listant les savoir-faire techniques
│   ├── projects.html        -> Page présentant les projets métiers réalisés
│   ├── contact.html         -> Page de contact avec formulaire interactif
│   ├── css/
│   │   └── style.css        -> Feuille de style globale et responsive
│   ├── js/
│   │   └── app.js           -> Micro-interactions et logique JS client
│   └── assets/
│       └── images/          -> Ressources visuelles et logos du site
└── README.txt               -> Le présent fichier d'instructions et qualité

--------------------------------------------------------------------------
3. SECTION QUALITE WEB & AMELIORATIONS APPORTEES
--------------------------------------------------------------------------
Conformément aux exigences du livrable, le code source a subi une démarche 
qualité rigoureuse, passant d'un code initial perfectible à une version 
finale optimisée selon les critères Opquast (Accessibilité, Performance, UX).

Voici la synthèse des améliorations concrètes apportées :

[A] ACCESSIBILITE (A11Y) & STRUCTURE
- Évitement du piège des "barres de compétences" en pourcentage (fausses metrics) 
  au profit d'un descriptif sémantique et textuel de mes réels savoir-faire.
- Structure HTML sémantique stricte avec l'implémentation de repères ARIA :
  <header>, <main>, <section>, <article>, <footer> et nav[aria-label].
- Accessibilité du formulaire de contact : chaque élément <input> et <textarea> 
  est explicitement lié à un <label> visible et descriptif pour les lecteurs d'écran.
- Le bouton du menu hamburger intègre un attribut [aria-label="Ouvrir le menu"] 
  pour garantir sa compréhension par les technologies d'assistance.

[B] RESPONSIVE DESIGN & COMPORTEMENT NAVIGATEUR
- Résolution du bug d'empilement vertical du Header sur mobile : Forçage du 
  comportement flex horizontal (flex-direction: row + justify-content: space-between) 
  pour maintenir le logo et le bouton hamburger alignés sur les petits écrans.
- Implémentation du "Checkbox Hack" en pur CSS permettant l'ouverture/fermeture 
  du menu mobile de manière fluide sans dépendance JavaScript lourde.
- Résolution du bug de masquage de contenu sur le tiroir mobile : Augmentation de 
  la propriété max-height (passée à 500px) et ajout d'un padding-bottom protecteur 
  pour garantir que le lien "Contact" soit 100% visible et cliquable (zone >= 44px).
- Refonte des grilles d'affichage : Passage automatique des grilles Desktop de 
  3 et 2 colonnes à 1 seule colonne verticale sur mobile (max-width: 768px).

[C] PERFORMANCE & ECO-CONCEPTION
- Séparation stricte des rôles : HTML pour la structure, CSS pour la présentation 
  et le responsive, JavaScript pour les micro-interactions.
- Rangement propre des fichiers statiques : Centralisation des images dans le 
  dossier dédié "/site/assets/images/" afin d'éviter la pollution de la racine.
- Utilisation de l'API moderne "IntersectionObserver" dans app.js pour animer 
  l'apparition fluide des cartes au défilement. Cette API native évite de surcharger 
  le processeur et préserve la batterie des appareils mobiles par rapport aux 
  anciens écouteurs d'événements de scroll ("window.onscroll").
- Script js/app.js encapsulé dans un écouteur "DOMContentLoaded" pour s'assurer 
  que le code JavaScript ne bloque jamais le rendu visuel initial (First Paint) de la page.

==========================================================================
MINI-RAPPORT QUALITE 
==========================================================================

QUALITÉ — Résumé

1) Accessibilité
- Problème : Risque d'incompréhension du site par les outils d'assistance (lecteurs d'écran). Absence de liens explicites entre les étiquettes et les champs du formulaire de contact, boutons mobiles (hamburger) non étiquetés, et utilisation de "barres de progression" abstraites pour exprimer les compétences professionnelles.
- Correction : Remplacement des barres de pourcentage par des blocs sémantiques purement textuels. Structuration HTML5 stricte avec des balises sémantiques (<header>, <main>, <nav>, <section>, <article>, <footer>). Ajout systématique d'attributs 'for' sur les <label> reliés aux 'id' des <input>, et intégration d'un [aria-label="Ouvrir le menu"] sur le bouton du menu mobile.
- Résultat : Une hiérarchie d'information claire et un site entièrement navigable au clavier et compatible avec les technologies d'assistance (conformité aux bonnes pratiques Opquast / WCAG).

2) Performance & Éco-conception
- Problème : Surcharge inutile du processeur et ralentissements potentiels de la page sur les appareils mobiles causés par des écouteurs d'événements de défilement classiques ("window.onscroll") pour gérer les animations, ainsi qu'un encombrement de la racine du projet par les fichiers médias.
- Correction : Centralisation et rangement rigoureux de toutes les ressources visuelles dans le sous-dossier "/site/assets/images/". Implémentation de l'API native moderne "IntersectionObserver" dans le fichier js/app.js pour déclencher l'apparition fluide des cartes uniquement lorsqu'elles entrent dans le champ de vision de l'utilisateur. Encapulation du script dans un événement "DOMContentLoaded".
- Résultat : Le script JavaScript ne bloque plus le rendu visuel initial (First Paint). La consommation de batterie sur mobile est grandement réduite grâce à l'utilisation d'une API native optimisée par le navigateur.

3) Corrections / Robustesse (Responsive)
- Problème : Rupture d'affichage majeure sur écran mobile (inférieur à 768px). Le logo et l'icône de navigation s'empilaient verticalement au centre au lieu de rester alignés. De plus, lors de l'ouverture du tiroir de navigation, le menu était trop court (max-height insuffisant) et masquait complètement le lien "Contact" suite à la propriété "overflow: hidden".
- Correction : Injection de règles Flexbox strictes dans la media query mobile pour forcer l'alignement horizontal (flex-direction: row) et la répartition aux extrémités (justify-content: space-between). Augmentation de la propriété max-height à 500px lors de l'activation du "Checkbox Hack" en pur CSS et ajout d'un padding-bottom de sécurité sous les liens.
- Résultat : Preuve visuelle par description claire : Le header conserve une structure sur une seule ligne parfaitement alignée sur mobile. Au clic sur l'icône hamburger, le menu se déroule de manière fluide et affiche l'intégralité des liens (Accueil, À propos, Compétences, Projets, Contact) de façon parfaitement lisible et cliquable (zone d'impact supérieure à 44x44px).

==========================================================================
Fin du document - Développé avec rigueur par Sara (2026).
