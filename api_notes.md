# Notes API AlQuran Cloud

## Endpoints Audio Découverts

### 1. Récupérer un Ayah avec audio
**Format:** `http://api.alquran.cloud/v1/ayah/{reference}/{edition}`

**Exemples:**
- Audio Alafasy: `http://api.alquran.cloud/v1/ayah/262/ar.alafasy`
- Texte arabe: `http://api.alquran.cloud/v1/ayah/262`
- Format alternatif: `http://api.alquran.cloud/v1/ayah/2:255/ar.alafasy`

### 2. Récupérer une Sourate complète
**Format:** `http://api.alquran.cloud/v1/surah/{surah_number}/{edition}`

**Exemples:**
- Sourate Al-Fatiha (1) avec audio: `http://api.alquran.cloud/v1/surah/1/ar.alafasy`
- Sourate Al-Ikhlas (112): `http://api.alquran.cloud/v1/surah/112/ar.alafasy`

### 3. Éditions disponibles
- `ar.alafasy` - Mishary Alafasy (récitateur populaire)
- `ar.husary` - Mahmoud Khalil Al-Husary
- `ar.minshawi` - Mohamed Siddiq El-Minshawi
- `quran-uthmani` - Texte arabe uniquement

## Structure de réponse JSON
```json
{
  "code": 200,
  "status": "OK",
  "data": {
    "number": 1,
    "text": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "audio": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
    "surah": {
      "number": 1,
      "name": "سُورَةُ ٱلْفَاتِحَةِ",
      "englishName": "Al-Faatiha",
      "numberOfAyahs": 7
    }
  }
}
```

## Plan d'intégration
1. Créer un hook React pour charger l'audio depuis l'API
2. Utiliser l'élément `<audio>` HTML5 pour la lecture
3. Synchroniser la lecture audio avec l'affichage du texte
4. Permettre à l'utilisateur de choisir le récitateur
