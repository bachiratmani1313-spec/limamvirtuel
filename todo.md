# TODO - L'Imam Virtuel

## ✅ Complété
- [x] Correction du bug des versets personnalisés (verseFrom1 et verseFrom2)
- [x] Sauvegarde automatique des préférences (Sourates, versets, durée d'apprentissage)
- [x] Système d'apprentissage du Coran (7/15/30 jours)
- [x] Page de dons avec IBAN uniquement (Stripe supprimé)
- [x] Copyright et mentions légales ajoutés
- [x] Audios corrigés (Tahiyyat, Salawat, Protection, Invocation affirmative)
- [x] Radio islamique avec récitations automatiques
- [x] 99 Noms d'Allah avec audios
- [x] Page Calligraphie arabe
- [x] Système de notation par étoiles (PageRating)
- [x] Vidéos éducatives (26 vidéos uploadées)
- [x] Synchronisation Manus → GitHub → Vercel
- [x] Correction bug Tahiyyat : Salawat récitée uniquement à la fin de la prière (pas à la 2ème Rakat)
- [x] Création de deux fichiers audio séparés : 05_tahiyya_courte.wav (At-Tahiyyat uniquement) et 05_salawat_new.wav (Salawat uniquement)
- [x] Modification du code pour utiliser At-Tahiyyat courte à la 2ème Rakat et At-Tahiyyat complète à la dernière Rakat
- [x] Logique de prière corrigée : Fajr (2 Rakats) sans Tahiyyat à la 2ème Rakat, Dhuhr/Asr/Maghrib/Isha avec Tahiyyat courte à la 2ème Rakat

## 🔄 En cours
- [ ] Corriger l'erreur de balise dans sitemap.xml ligne 2 (double balise <loc>)
- [ ] Tester la synchronisation automatique vers Vercel
- [ ] Vérifier que tous les audios fonctionnent sur Vercel

## 📋 À faire
- [ ] Ajouter plus de vidéos éducatives (objectif : 100 vidéos)
- [ ] Configurer Google AdSense
- [ ] Créer deuxième application (Mosquées de Belgique)

## 🐛 Bugs à corriger (Priorité haute)
- [x] Bug de retour automatique à Rakat 1 lors de la modification de Rakat 2 (CORRIGÉ - état activeTab remontré dans le composant parent)
- [x] Ajouter des boutons +/- pour les versets (au lieu de dropdowns) pour améliorer l'UX mobile (IMPLÉMENTÉ)
- [x] Bug de sauvegarde inconstante (parfois ça sauve, parfois non)
- [ ] Améliorer le programme d'apprentissage (répartition des versets sur 7/15/30 jours)

## 🎨 Graphiques et design
- [ ] Créer des illustrations pour les mouvements de prière (Qiyam, Ruku, Sujud, Tahiyyat, Salam)
- [ ] Créer une légende/mode d'emploi pour l'application
- [ ] Créer des icônes pour chaque bouton de l'application
- [ ] Créer un guide des ablutions (wudu) avec explications

## 🔔 Système de rappel automatique (En attente)
- [ ] Rechercher et intégrer une API de calcul des heures de prière (Aladhan ou Islamic Network)
- [ ] Créer une page de paramètres pour activer/désactiver les notifications par prière
- [ ] Implémenter la géolocalisation automatique et le calcul des heures de prière
- [ ] Configurer les notifications push avec le son de l'Adhan de l'application
- [ ] Tester le système de rappel automatique sur mobile et PC

## 📚 Guides visuels (En cours)
- [ ] Générer des illustrations pour les positions de prière (Qiyam, Ruku, Sujud, Tahiyyat, Salam)
- [ ] Créer une page "Guide de la prière" avec illustrations et explications détaillées
- [ ] Créer une page "Guide des ablutions (Wudu)" avec illustrations et étapes détaillées
- [ ] Ajouter un petit rectangle/encadré sur la page de prière avec résumé du guide
- [ ] Tester les guides et créer un checkpoint

## 📖 Contenu religieux à ajouter
- [ ] Créer une page "Invocations pour les malades" avec les 8 Hadiths extraits du PDF (Notes_260109_092115.pdf)

## 🚀 Améliorations UX en cours (9 Janvier 2026 - Suite)

- [x] Implémenter un sélecteur rapide de versets (clic sur le numéro → grille de sélection) (IMPLÉMENTÉ)
- [x] Système hybride : boutons +/- pour ajustements rapides + clic sur numéro pour sauts importants (IMPLÉMENTÉ)
- [x] Éviter les chargements multiples (un seul chargement au lieu de 7 quand on passe de 8 à 15) (CORRIGÉ)

## 🎨 Illustrations des mouvements de prière (9 Janvier 2026)

- [x] Rechercher et télécharger des illustrations de mouvements de prière (Takbir, Ruku, Sujud, Jalsa, Tashahhud) (IMPLÉMENTÉ - icônes minimalistes)
- [x] Intégrer les illustrations dans la page de prière (à côté du rectangle vert avec les Sourates) (IMPLÉMENTÉ)
- [x] Synchroniser les illustrations avec les étapes actuelles de la prière (IMPLÉMENTÉ - fonction getPrayerIllustration)
- [ ] Tester les illustrations sur mobile et desktop (EN ATTENTE - checkpoint requis)

## 🤲 Hadiths pour les malades (Priorité haute)

- [ ] Créer une page "Invocations pour les malades"
- [ ] Intégrer les 8 Hadiths extraits du PDF (Notes_260109_092115.pdf)
- [ ] Ajouter texte arabe + traduction française
- [ ] Ajouter audio de récitation (si disponible)
- [ ] Design spirituel et apaisant

## 🚀 Push vers GitHub (À la fin de tous les rajouts)

- [ ] Créer un checkpoint final
- [ ] Pousser vers GitHub depuis l'interface Manus (Settings → GitHub)

## 🐛 Debug illustrations (9 Janvier 2026 - Urgent)

- [x] Débugger pourquoi les illustrations ne s'affichent pas pendant la prière (CORRIGÉ - images trop grandes)
- [x] Vérifier la fonction getPrayerIllustration() et les conditions de détection (VÉRIFIÉ)
- [x] Remplacer les illustrations complètes par des icônes/logos simples (IMPLÉMENTÉ - icônes minimalistes en vert émeraude)
- [ ] Tester l'affichage des icônes pendant la prière (EN ATTENTE - checkpoint requis)

## 🚨 Debug urgent - Icônes ne s'affichent pas (9 Janvier 2026)

- [ ] Vérifier que la fonction getPrayerIllustration() retourne bien les chemins d'images
- [ ] Ajouter des logs de debug pour voir quelle étape est détectée
- [ ] Vérifier que les images sont bien chargées dans le navigateur
- [ ] Simplifier la logique de détection si nécessaire

## 🎨 Affichage fixe des postures (9 Janvier 2026 - Nouvelle demande)

- [ ] Remplacer l'affichage dynamique par un affichage fixe de toutes les 5 postures
- [ ] Disposer les 5 icônes l'une derrière l'autre (horizontalement sur desktop, verticalement sur mobile)
- [ ] Afficher en permanence sur la page /app (page principale)
- [ ] Optimiser la taille des icônes pour un affichage compact

## 🎨 Affichage fixe des postures (9 Janvier 2026 - Nouvelle demande)

- [x] Créer une section "Guide des postures de prière" sur la page /app (IMPLÉMENTÉ)
- [x] Afficher les 5 icônes en ligne (Takbir, Qiyam, Ruku, Sujud, Jalsa) (IMPLÉMENTÉ)
- [x] Layout horizontal sur desktop, vertical sur mobile (IMPLÉMENTÉ - grille responsive)
- [x] Ajouter les noms des postures sous chaque icône (IMPLÉMENTÉ)

## 🤲 Invocations pour les malades - Intégration dans page native (9 Janvier 2026)

- [x] Extraire les 7 Hadiths du PDF Notes_260109_092115.pdf (COMPLÉTÉ)
- [x] Ajouter une section "Invocations pour les Malades" dans /invocations (COMPLÉTÉ)
- [x] Intégrer les 7 Hadiths avec texte arabe + traduction française (COMPLÉTÉ)
- [x] Garder le même design que les sections Matin/Soir (COMPLÉTÉ)
- [x] Supprimer la page séparée /invocations-malades (COMPLÉTÉ)
- [x] Supprimer la route dans App.tsx (COMPLÉTÉ)
- [x] Tester et créer un checkpoint final (COMPLÉTÉ)

## 🎵 Popup Radio avec Informations Récitateur (9 Janvier 2026)

- [x] Ajouter un popup élégant qui s'affiche au clic sur le bouton radio (COMPLÉTÉ)
- [x] Afficher le nom du récitateur (Omar Hisham Al-Arabi, Abdulaziz Suhaim) (COMPLÉTÉ)
- [x] Afficher le nom de la Sourate en cours (Ya-Sin, Ar-Rahman, etc.) (COMPLÉTÉ)
- [x] Afficher le type (Récitation Coranique / Invocations du Matin / Invocations du Soir) (COMPLÉTÉ)
- [x] Ajouter les contrôles : Play/Pause, Suivant (COMPLÉTÉ)
- [x] Design vert/doré cohérent avec le site (COMPLÉTÉ)
- [x] Tester et créer un checkpoint (COMPLÉTÉ)

## 📖 Page Mode d'emploi (9 Janvier 2026)

- [x] Créer la page /mode-emploi avec explications visuelles (COMPLÉTÉ)
- [x] Expliquer comment utiliser la Radio Islamique (bouton doré) (COMPLÉTÉ)
- [x] Expliquer comment utiliser l'Application de Prière (COMPLÉTÉ)
- [x] Expliquer comment lire le Coran (114 Sourates) (COMPLÉTÉ)
- [x] Expliquer comment trouver les Invocations quotidiennes (COMPLÉTÉ)
- [x] Expliquer comment apprendre l'Arabe (COMPLÉTÉ)
- [x] Expliquer comment regarder les Vidéos Éducatives (COMPLÉTÉ)
- [x] Expliquer comment lire les Hadiths authentiques (COMPLÉTÉ)
- [x] Expliquer comment écouter les 99 Noms d'Allah (COMPLÉTÉ)
- [x] Ajouter la route dans App.tsx (COMPLÉTÉ)
- [x] Ajouter un lien dans le footer (COMPLÉTÉ)
- [x] Tester et créer un checkpoint (COMPLÉTÉ)

## 📖 Renommer menu "Autres" en "Guide d'Utilisation" (9 Janvier 2026)

- [ ] Renommer le menu "ℹ️ Autres" en "📖 Guide d'Utilisation"
- [ ] Ajouter "Mode d'Emploi" dans ce menu
- [ ] Retirer "Mode d'Emploi" du footer
- [ ] Tester et créer un checkpoint

## 📖 Nouvel onglet "Guide" (9 Janvier 2026)

- [x] Créer un nouvel onglet "📖 Guide" dans le menu principal (COMPLÉTÉ)
- [x] Ajouter "Mode d'Emploi" dans ce menu déroulant (COMPLÉTÉ)
- [x] Retirer "Mode d'Emploi" du footer (COMPLÉTÉ)
- [x] Tester et créer un checkpoint (COMPLÉTÉ)

## 🕌 Sermon du Vendredi en Direct (9 Janvier 2026)

- [x] Rechercher des mosquées qui diffusent le sermon du vendredi en direct (COMPLÉTÉ)
- [x] Identifier le Centre El-Hikma de Bruxelles (Vendredi 13h00) (COMPLÉTÉ)
- [x] Ajouter un bouton "Sermon du Vendredi en Direct" dans l'onglet Jumu'ah (COMPLÉTÉ)
- [x] Intégrer le lien YouTube du Centre El-Hikma (COMPLÉTÉ)
- [x] Afficher l'horaire : Vendredi à 13h00 (Bruxelles) (COMPLÉTÉ)
- [x] Ajouter les sermons de La Mecque (Masjid al-Haram) (COMPLÉTÉ)
- [x] Ajouter les sermons de Médine (Masjid an-Nabawi) (COMPLÉTÉ)
- [x] Afficher les horaires locaux (Arabie Saoudite) (COMPLÉTÉ)
- [x] Créer un popup de notification 10 min avant le sermon (COMPLÉTÉ)
- [x] Détecter le jour (Vendredi) et calculer le temps restant (COMPLÉTÉ)
- [x] Ajouter un son de notification (COMPLÉTÉ)
- [x] Tester les notifications et créer un checkpoint (COMPLÉTÉ)

## 📝 Section Articles/Blog pour Google AdSense (10 Janvier 2026)

- [x] Créer une page /articles avec liste d'articles (COMPLÉTÉ)
- [x] Écrire 2 articles riches en contenu (2000+ mots chacun) : (COMPLÉTÉ)
  - [x] Les 5 piliers de l'Islam : Guide Complet
  - [x] Guide complet de la prière en Islam (Salat)
- [x] Ajouter un système de notation par étoiles (COMPLÉTÉ)
- [x] Ajouter un lien "Articles" dans le menu Guide (COMPLÉTÉ)
- [ ] Écrire 8+ articles supplémentaires (EN COURS) :
  - Histoire de l'Islam
  - Biographies des prophètes
  - Guide du jeûne (Ramadan)
  - Commentaires de Sourates populaires
  - Signification des 99 Noms d'Allah
  - Guide du Hajj et de la Omra
  - L'importance de la Zakat
  - Les bonnes manières en Islam (Adab)
- [ ] Optimiser le SEO de chaque article
- [x] Tester et créer un checkpoint (COMPLÉTÉ)

## 🌍 Version Arabe du Site (10 Janvier 2026)

- [x] Ajouter un sélecteur de langue (Français/Arabe/العربية) (COMPLÉTÉ)
- [x] Créer le contexte LanguageContext (COMPLÉTÉ)
- [x] Adapter la direction du texte (RTL pour l'arabe) (COMPLÉTÉ)
- [x] Ajouter le sélecteur dans le header (COMPLÉTÉ)
- [ ] Traduire toutes les pages en arabe (EN COURS - traductions de base ajoutées)
- [ ] Tester avec des utilisateurs marocains
- [x] Créer un checkpoint (COMPLÉTÉ)

## 🌍 Traduction Complète en Arabe (10 Janvier 2026 - URGENT)

- [ ] Ajouter TOUTES les traductions arabes dans LanguageContext.tsx
  - Page d'accueil (tous les titres, paragraphes, sections)
  - Menu et navigation
  - Page Articles
  - Page Mode d'Emploi
  - Page Invocations
  - Page Coran
  - Page Hadiths
  - Page Vidéos
  - Page Apprendre
  - Footer
- [ ] Remplacer le texte en dur par t("key") dans tous les composants
- [ ] Traduire les 2 articles complets en arabe
- [ ] Tester le changement de langue complet
- [ ] Déployer sur Vercel

## 🌍 Traduction Complète + Corrections (31 Janvier 2026 - PRIORITÉ ABSOLUE)

- [x] Lire SiteHome.tsx pour comprendre la structure complète (COMPLÉTÉ)
- [x] Ajouter 350+ traductions arabes dans LanguageContext.tsx (COMPLÉTÉ)
- [x] Modifier SiteHome.tsx pour utiliser t("key") partout (620 lignes) (COMPLÉTÉ)
- [x] Traduire SiteHeaderWithCategories.tsx (menu complet) (COMPLÉTÉ)
- [ ] Traduire Articles.tsx et ArticleDetail.tsx (EN ATTENTE)
- [ ] Traduire SiteFooter.tsx (EN ATTENTE)
- [x] Vérifier le système d'étoiles sur les articles (COMPLÉTÉ - code correct)
- [ ] Créer 2 versions de l'image hero (FR + AR) (EN ATTENTE)
- [ ] Tester complètement le changement de langue (EN COURS)
- [ ] Déployer sur Vercel avec token GitHub (EN ATTENTE)

## 🌍 Traduction Pages Secondaires (31 Janvier 2026 - COMPLÉTÉ)

- [x] Identifier toutes les pages avec texte en dur (COMPLÉTÉ)
- [x] Ajouter traductions pour Articles.tsx et ArticleDetail.tsx (COMPLÉTÉ)
- [x] Ajouter traductions pour SiteFooter.tsx (COMPLÉTÉ)
- [x] Traduire Articles.tsx (liste des articles) (COMPLÉTÉ)
- [x] Traduire ArticleDetail.tsx (page détail article) (COMPLÉTÉ)
- [x] Traduire SiteFooter.tsx (footer complet) (COMPLÉTÉ)
- [x] Tester toutes les pages en FR et AR (COMPLÉTÉ)
- [x] Créer checkpoint final (EN COURS)

## 🌍 Traduction Pages Restantes (31 Janvier 2026 - EN COURS)

- [ ] Lire About.tsx pour identifier le texte à traduire
- [ ] Lire Partenaires.tsx pour identifier le texte à traduire
- [ ] Lire MentionsLegales.tsx pour identifier le texte à traduire
- [ ] Lire PolitiqueConfidentialite.tsx pour identifier le texte à traduire
- [ ] Lire SolidariteYassin.tsx pour identifier le texte à traduire
- [ ] Lire DonPage.tsx pour identifier le texte à traduire
- [ ] Ajouter toutes les traductions dans LanguageContext.tsx
- [ ] Traduire About.tsx avec useLanguage et t()
- [ ] Traduire Partenaires.tsx avec useLanguage et t()
- [ ] Traduire MentionsLegales.tsx avec useLanguage et t()
- [ ] Traduire PolitiqueConfidentialite.tsx avec useLanguage et t()
- [ ] Traduire SolidariteYassin.tsx avec useLanguage et t()
- [ ] Traduire DonPage.tsx avec useLanguage et t()
- [ ] Tester toutes les pages en FR et AR
- [ ] Créer checkpoint final

## 🕌 Traduction Pages d'Enseignement Islamique (31 Janvier 2026 - PRIORITÉ ABSOLUE)

- [ ] Lire Apprendre.tsx pour identifier le texte à traduire
- [ ] Lire CoranPage.tsx pour identifier le texte à traduire
- [ ] Lire HadithsPage.tsx pour identifier le texte à traduire
- [ ] Lire Invocations.tsx pour identifier le texte à traduire
- [ ] Lire ModeEmploi.tsx pour identifier le texte à traduire
- [ ] Ajouter toutes les traductions dans LanguageContext.tsx
- [x] Traduire Apprendre.tsx (Guide prière + 5 piliers) (COMPLÉTÉ)
- [x] Traduire CoranPage.tsx (COMPLÉTÉ)
- [ ] Traduire HadithsPage.tsx
- [x] Traduire Invocations.tsx (COMPLÉTÉ)
- [x] Traduire ModeEmploi.tsx (COMPLÉTÉ)
- [ ] Traduire toutes les autres pages d'enseignement
- [ ] Tester toutes les pages en FR et AR
- [ ] Créer checkpoint final

## 💙 Traduction SolidariteYassin (31 Janvier 2026 - COMPLÉTÉ)

- [x] Ajouter traductions françaises pour SolidariteYassin dans LanguageContext (COMPLÉTÉ)
- [x] Ajouter traductions arabes pour SolidariteYassin dans LanguageContext (COMPLÉTÉ)
- [x] Traduire SolidariteYassin.tsx avec useLanguage et t() (COMPLÉTÉ)
- [x] Tester la page en FR et AR (COMPLÉTÉ)
- [x] Créer checkpoint final (EN COURS)

## 📚 Traduction 10 Pages d'Enseignement (31 Janvier 2026 - EN COURS)

- [ ] Analyser les 10 pages pour identifier le texte à traduire
- [x] Traduire CoranPage.tsx (COMPLÉTÉ)
- [ ] Traduire LectureCoran.tsx
- [ ] Traduire HadithsPage.tsx
- [x] Traduire Invocations.tsx (COMPLÉTÉ)
- [ ] Traduire TajwidPage.tsx
- [ ] Traduire LettresPage.tsx
- [ ] Traduire CalligraphiePage.tsx
- [ ] Traduire AllahNamesPage.tsx
- [ ] Traduire VideosPage.tsx
- [ ] Traduire CoursEducatifs.tsx
- [ ] Tester toutes les pages en FR et AR
- [ ] Créer checkpoint final

## 📱 Fonctionnalité Partage Réseaux Sociaux (31 Janvier 2026 - EN COURS)

- [ ] Créer un composant ShareButtons réutilisable
- [ ] Ajouter les traductions pour les boutons de partage (FR + AR)
- [ ] Intégrer ShareButtons dans CoranPage.tsx (chaque Sourate)
- [ ] Intégrer ShareButtons dans Invocations.tsx (chaque Invocation)
- [ ] Tester le partage sur Facebook, Twitter, WhatsApp
- [ ] Tester la fonction "Copier le lien"
- [ ] Créer checkpoint final
