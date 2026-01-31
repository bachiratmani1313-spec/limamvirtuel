#!/usr/bin/env python3
import requests
import json

# Liste des 26 vidéos
videos = [
    # Coran & Sourates (5 vidéos)
    {"title": "Tafsir Sourate Al-Fatiha", "description": "Explication détaillée de la Sourate Al-Fatiha", "category": "coran", "videoUrl": "https://www.youtube.com/embed/placeholder1"},
    {"title": "Tafsir Sourate Al-Baqarah", "description": "Introduction à la plus longue Sourate du Coran", "category": "coran", "videoUrl": "https://www.youtube.com/embed/placeholder2"},
    {"title": "Les Noms d'Allah", "description": "Découvrez les 99 noms d'Allah", "category": "foi", "videoUrl": "https://www.youtube.com/embed/placeholder3"},
    {"title": "Tafsir Sourate Yusuf", "description": "Histoire du Prophète Joseph", "category": "coran", "videoUrl": "https://www.youtube.com/embed/placeholder4"},
    {"title": "Tafsir Sourate Al-Kahf", "description": "La Sourate de la Caverne", "category": "coran", "videoUrl": "https://www.youtube.com/embed/placeholder5"},
    
    # Prophète Mohammed ﷺ (5 vidéos)
    {"title": "La Naissance du Prophète", "description": "Année de l'Éléphant", "category": "prophete", "videoUrl": "https://www.youtube.com/embed/placeholder6"},
    {"title": "La Première Révélation", "description": "Grotte de Hira", "category": "prophete", "videoUrl": "https://www.youtube.com/embed/placeholder7"},
    {"title": "L'Hégire", "description": "Migration à Médine", "category": "prophete", "videoUrl": "https://www.youtube.com/embed/placeholder8"},
    {"title": "Le Dernier Sermon", "description": "Sermon d'adieu du Prophète", "category": "prophete", "videoUrl": "https://www.youtube.com/embed/placeholder9"},
    {"title": "Les Miracles du Prophète", "description": "Miracles authentiques", "category": "prophete", "videoUrl": "https://www.youtube.com/embed/placeholder10"},
    
    # Les Anges (4 vidéos)
    {"title": "Jibril - Ange de la Révélation", "description": "Le rôle de l'ange Gabriel", "category": "anges", "videoUrl": "https://www.youtube.com/embed/placeholder11"},
    {"title": "Mikail - Ange de la Subsistance", "description": "Distribution de la pluie", "category": "anges", "videoUrl": "https://www.youtube.com/embed/placeholder12"},
    {"title": "Israfil - Ange de la Trompette", "description": "Jour du Jugement", "category": "anges", "videoUrl": "https://www.youtube.com/embed/placeholder13"},
    {"title": "Les Anges Gardiens", "description": "Raqib et Atid", "category": "anges", "videoUrl": "https://www.youtube.com/embed/placeholder14"},
    
    # Foi & Croyances (4 vidéos)
    {"title": "Les 6 Piliers de la Foi", "description": "Iman complet", "category": "foi", "videoUrl": "https://www.youtube.com/embed/placeholder15"},
    {"title": "Tawhid - Unicité d'Allah", "description": "Concept fondamental", "category": "foi", "videoUrl": "https://www.youtube.com/embed/placeholder16"},
    {"title": "Le Jour du Jugement", "description": "Yawm al-Qiyamah", "category": "foi", "videoUrl": "https://www.youtube.com/embed/placeholder17"},
    {"title": "Le Destin", "description": "Al-Qadar et prédestination", "category": "foi", "videoUrl": "https://www.youtube.com/embed/placeholder18"},
    
    # Histoires des Sahabas (4 vidéos)
    {"title": "Abu Bakr As-Siddiq", "description": "Le Premier Calife", "category": "sahabas", "videoUrl": "https://www.youtube.com/embed/placeholder19"},
    {"title": "Omar ibn Al-Khattab", "description": "Le Juste", "category": "sahabas", "videoUrl": "https://www.youtube.com/embed/placeholder20"},
    {"title": "Othman ibn Affan", "description": "Le Généreux", "category": "sahabas", "videoUrl": "https://www.youtube.com/embed/placeholder21"},
    {"title": "Ali ibn Abi Talib", "description": "Le Lion d'Allah", "category": "sahabas", "videoUrl": "https://www.youtube.com/embed/placeholder22"},
    
    # Leçons de Vie (4 vidéos)
    {"title": "La Patience en Islam", "description": "Sabr face aux épreuves", "category": "lecons", "videoUrl": "https://www.youtube.com/embed/placeholder23"},
    {"title": "La Gratitude", "description": "Shukr - Remercier Allah", "category": "lecons", "videoUrl": "https://www.youtube.com/embed/placeholder24"},
    {"title": "Le Bon Comportement", "description": "Akhlaq en Islam", "category": "lecons", "videoUrl": "https://www.youtube.com/embed/placeholder25"},
    {"title": "La Confiance en Allah", "description": "Tawakkul", "category": "lecons", "videoUrl": "https://www.youtube.com/embed/placeholder26"},
]

print("🎬 Ajout des 26 vidéos via tRPC...\n")

# URL de l'API tRPC
api_url = "https://3000-irx9qv79mq8ie8kknp4h4-1f85f60e.us2.manus.computer/api/trpc/video.create"

count = 0
for video in videos:
    try:
        response = requests.post(
            api_url,
            json={"json": video},
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            count += 1
            print(f"✅ {count}. {video['title']}")
        else:
            print(f"❌ Erreur pour '{video['title']}': {response.status_code}")
    except Exception as e:
        print(f"❌ Exception pour '{video['title']}': {str(e)}")

print(f"\n🎉 {count} vidéos ajoutées avec succès !")
