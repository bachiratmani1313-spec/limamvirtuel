#!/bin/bash

# Les 25 vidéos restantes (la première est déjà ajoutée)
videos=(
  "Tafsir Sourate Al-Fatiha|Explication détaillée|coran|placeholder1"
  "Tafsir Sourate Al-Baqarah|Introduction|coran|placeholder2"
  "Les Noms d Allah|99 noms|foi|placeholder3"
  "Tafsir Sourate Yusuf|Histoire Joseph|coran|placeholder4"
  "Tafsir Sourate Al-Kahf|Sourate Caverne|coran|placeholder5"
  "La Naissance du Prophète|Année Éléphant|prophete|placeholder6"
  "La Première Révélation|Grotte Hira|prophete|placeholder7"
  "L Hégire|Migration Médine|prophete|placeholder8"
  "Le Dernier Sermon|Sermon adieu|prophete|placeholder9"
  "Les Miracles du Prophète|Miracles authentiques|prophete|placeholder10"
  "Jibril|Ange Révélation|anges|placeholder11"
  "Mikail|Ange Subsistance|anges|placeholder12"
  "Israfil|Ange Trompette|anges|placeholder13"
  "Les Anges Gardiens|Raqib Atid|anges|placeholder14"
  "Les 6 Piliers Foi|Iman complet|foi|placeholder15"
  "Tawhid|Unicité Allah|foi|placeholder16"
  "Le Jour Jugement|Yawm Qiyamah|foi|placeholder17"
  "Le Destin|Al-Qadar|foi|placeholder18"
  "Abu Bakr As-Siddiq|Premier Calife|sahabas|placeholder19"
  "Omar ibn Al-Khattab|Le Juste|sahabas|placeholder20"
  "Othman ibn Affan|Le Généreux|sahabas|placeholder21"
  "Ali ibn Abi Talib|Lion Allah|sahabas|placeholder22"
  "La Patience Islam|Sabr|lecons|placeholder23"
  "La Gratitude|Shukr|lecons|placeholder24"
  "Le Bon Comportement|Akhlaq|lecons|placeholder25"
  "La Confiance Allah|Tawakkul|lecons|placeholder26"
)

for video in "${videos[@]}"; do
  IFS='|' read -r title desc category url <<< "$video"
  echo "INSERT INTO videos (title, description, category, video_url, view_count, created_at, updated_at) VALUES ('$title', '$desc', '$category', 'https://www.youtube.com/embed/$url', 0, NOW(), NOW());"
done
