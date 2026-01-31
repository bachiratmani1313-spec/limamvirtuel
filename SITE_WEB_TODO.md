# 🌐 Site Web L'Imam Virtuel - TODO

## 🎯 Objectif
Créer un site web vitrine pour présenter l'application L'Imam Virtuel et offrir une bibliothèque islamique complète avec Coran et Hadiths.

---

## 🎨 Design System

### Palette de Couleurs (Inspirée de la Vidéo Hadith)
- [ ] Vert foncé : `#1a4d3e` (fond principal)
- [ ] Doré/Or : `#d4af37` (bordures, accents, titres)
- [ ] Beige clair : `#f5f1e8` (fond des cartes)
- [ ] Noir : `#1a1a1a` (texte principal)
- [ ] Blanc : `#ffffff` (texte sur fond foncé)

### Typographie
- [ ] Police arabe : Amiri ou Scheherazade (Google Fonts)
- [ ] Police française : Merriweather ou Lora (serif élégant)
- [ ] Police UI : Inter (sans-serif moderne)

### Motifs Islamiques
- [ ] Motifs géométriques en arrière-plan (subtils)
- [ ] Bordures dorées autour des cartes
- [ ] Coins arrondis avec style élégant

---

## 📄 Pages à Créer

### 1. Page d'Accueil (/)
- [ ] Hero section avec titre "L'Imam Virtuel"
- [ ] Description courte du projet
- [ ] Bouton "Télécharger l'Application" (lien vers /app)
- [ ] Captures d'écran de l'application
- [ ] Section "Fonctionnalités" (horaires prière, Adhan, Qibla, etc.)
- [ ] Section "Bibliothèque Islamique" (lien vers Coran et Hadiths)
- [ ] Footer avec liens et copyright

### 2. Page Coran - Structure Révisée (3 Pages Séparées)

#### 2A. Page Coran Audio (/coran/audio) - Écoute Pure
- [ ] Titre "Le Saint Coran - Écoute"
- [ ] Liste des 114 sourates avec numéro et nom (arabe + français)
- [ ] Lecteur audio intégré (play, pause, barre de progression)
- [ ] Récitateurs multiples : Hicham Omar, Al-Afasy, etc.
- [ ] **PAS de texte** pour favoriser la concentration auditive
- [ ] Filtres : par Juz, par récitateur

#### 2B. Page Coran Lecture (/coran/lecture) - Lecture Pure
- [ ] Titre "Le Saint Coran - Lecture"
- [ ] Texte arabe complet de chaque sourate
- [ ] Traduction française en parallèle
- [ ] Navigation entre les sourates (précédent/suivant)
- [ ] Recherche par numéro ou nom de sourate
- [ ] **PAS d'audio** pour favoriser la concentration visuelle
- [ ] Possibilité d'afficher/masquer la traduction

#### 2C. Page Tajwid/Tartile (/apprendre/tajwid) - Apprentissage
- [ ] Titre "Apprendre le Tajwid et le Tartile"
- [ ] Audio + Texte **synchronisés**
- [ ] Surlignage du mot en cours de récitation
- [ ] Règles de Tajwid expliquées (Ghunna, Qalqalah, Madd, etc.)
- [ ] Ralentissement possible de l'audio pour apprendre
- [ ] Exercices de prononciation
- [ ] Liste de récitateurs spécialisés en Tartile

### 3. Page Hadiths (/hadiths)
- [ ] Titre "Hadiths du Prophète ﷺ"
- [ ] Boutons de basculement : [🎧 Écoute] [📖 Lecture]
- [ ] **Mode Écoute** :
  - [ ] Liste de hadiths avec audio
  - [ ] Lecteur audio intégré
- [ ] **Mode Lecture** :
  - [ ] Texte arabe + traduction française
  - [ ] Référence (Bukhari, Muslim, etc.)
  - [ ] Catégories (prière, jeûne, comportement, etc.)
- [ ] Filtres par catégorie et source

### 4. Page Apprendre (/apprendre)
- [ ] Titre "Apprendre l'Islam"
- [ ] **Section Alphabet Arabe** :
  - [ ] 28 lettres de l'alphabet avec prononciation
  - [ ] Audio de chaque lettre
  - [ ] Exercices interactifs
- [ ] **Section Lire les Sourates** :
  - [ ] Guide de lecture avec règles de Tajwid
  - [ ] Exercices de lecture avec audio
- [ ] **Section Guide de Prière** :
  - [ ] Étapes de la prière avec images
  - [ ] Invocations à réciter
  - [ ] Vidéos tutoriels

### 5. Page Vidéos (/videos)
- [ ] Titre "Vidéos et Cours"
- [ ] Intégration YouTube
- [ ] Catégories : Hadiths, Cours de Coran, Invocations, Tutoriels
- [ ] Grille de vidéos avec miniatures

### 6. Page À Propos (/about)
- [ ] Titre "À Propos de L'Imam Virtuel"
- [ ] Mission et vision du projet
- [ ] Histoire du projet
- [ ] Équipe (votre nom et rôle)
- [ ] Contact

### 7. Page Don (/don)
- [ ] Titre "Soutenir le Projet"
- [ ] Explication de l'utilisation des dons (hébergement, IA, etc.)
- [ ] Bouton "Faire un Don" (Sadaqah)
- [ ] Intégration Stripe (optionnel pour plus tard)
- [ ] Message de remerciement

---

## 🧭 Navigation

### Menu Principal (Header)
- [ ] Logo "L'Imam Virtuel" (icône croissant de lune)
- [ ] Liens : Accueil | Coran | Hadiths | Apprendre | Vidéos | À propos | Don
- [ ] Bouton "Télécharger l'App" (CTA)
- [ ] Responsive (menu burger sur mobile)

### Footer
- [ ] Liens rapides (toutes les pages)
- [ ] Réseaux sociaux (optionnel)
- [ ] Copyright © 2025 L'Imam Virtuel
- [ ] Mention "Application gratuite sans publicité"

---

## 🔧 Fonctionnalités Techniques

### Lecteur Audio
- [ ] Composant AudioPlayer réutilisable
- [ ] Contrôles : play, pause, stop, volume
- [ ] Barre de progression
- [ ] Temps écoulé / temps total

### API Coran
- [ ] Utiliser API Quran.com ou Al-Quran Cloud
- [ ] Récupérer les 114 sourates (texte arabe + traduction)
- [ ] Récupérer les audio des récitateurs

### SEO
- [ ] Balises meta pour chaque page
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Open Graph pour partage sur réseaux sociaux

---

## 📱 Responsive Design
- [ ] Mobile-first approach
- [ ] Breakpoints : mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- [ ] Navigation adaptée sur mobile
- [ ] Cartes empilées sur mobile

---

## ✅ Checklist de Livraison
- [ ] Toutes les pages créées et fonctionnelles
- [ ] Design cohérent avec la vidéo hadith
- [ ] Modes écoute + lecture pour Coran et Hadiths
- [ ] Navigation fluide entre les pages
- [ ] Responsive sur mobile, tablet, desktop
- [ ] SEO optimisé
- [ ] Tests sur différents navigateurs
- [ ] Checkpoint créé
- [ ] Livraison à l'utilisateur

---

## 🚀 Prochaines Étapes (Après Livraison)
- [ ] Intégrer l'IA Imam Virtuel (chat)
- [ ] Ajouter plus de hadiths et vidéos
- [ ] Créer un blog pour articles islamiques
- [ ] Ajouter un système de favoris pour sourates et hadiths
- [ ] Statistiques de lecture (nombre de sourates lues, etc.)


#### 4C. Page Calligraphie Arabe (/apprendre/calligraphie) - ✨ NOUVEAU
**Verset coranique** : "Noun. Par la plume et ce qu'ils écrivent !" (68:1)

- [ ] Titre "Apprendre la Calligraphie Arabe"
- [ ] Verset 68:1 en haut de page (arabe + français)
- [ ] **Les 28 Lettres de l'Alphabet Arabe** :
  - [ ] Chaque lettre avec ses 4 formes (isolée, initiale, médiane, finale)
  - [ ] Prononciation audio de chaque lettre
  - [ ] Animation montrant comment tracer la lettre
  - [ ] Ordre d'écriture des traits
- [ ] **Styles de Calligraphie** :
  - [ ] Naskh (نسخ) - Style d'écriture courant
  - [ ] Thuluth (ثلث) - Style décoratif
  - [ ] Diwani (ديواني) - Style ottoman
  - [ ] Kufi (كوفي) - Style géométrique
- [ ] **Exercices Interactifs** :
  - [ ] Tracer les lettres sur l'écran (avec souris ou doigt)
  - [ ] Assembler des mots simples (ex: "سلام", "الله")
  - [ ] Écrire des phrases coraniques simples
  - [ ] Validation de l'écriture (avec IA plus tard)
- [ ] **Galerie de Calligraphies Célèbres** :
  - [ ] Bismillah en différents styles
  - [ ] Versets coraniques calligraphiés
  - [ ] 99 Noms d'Allah en calligraphie
  - [ ] Possibilité de télécharger les images
- [ ] **Ressources** :
  - [ ] Vidéos tutoriels YouTube intégrées
  - [ ] Liens vers des calligraphes célèbres
  - [ ] Guides PDF téléchargeables

---

## 🎨 Design Unique : Citations Coraniques sur Chaque Page

**Stratégie de différenciation** : Chaque page du site est basée sur un verset ou hadith spécifique

### Exemples d'Application

1. **Page Tartile** → "Warattilou al-Qur'an al-Tartilin" (73:4)
   - Citation du verset en haut de la page
   - Explication de pourquoi le Tartile est important selon Allah

2. **Page Écoute** → "Wa idha quri'a al-Qur'anu fastami'u lahu wa ansitu" (7:204)
   - "Quand le Coran est récité, écoutez-le attentivement et faites silence"
   - Justifie pourquoi on sépare écoute et lecture

3. **Page Prière** → "Inna as-salata kanat 'ala al-mu'minina kitaban mawqutan" (4:103)
   - "La prière est prescrite aux croyants à des heures déterminées"
   - Justifie l'importance des horaires précis

4. **Page Invocations** → "Ud'uni astajib lakum" (40:60)
   - "Invoquez-Moi, Je vous répondrai"

5. **Page Calligraphie** → "Noun. Wal-qalami wa ma yasturun" (68:1)
   - "Par la plume et ce qu'ils écrivent"
   - Justifie l'importance de l'écriture et de la calligraphie

---
