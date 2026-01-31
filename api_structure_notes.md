# Structure de l'API AlQuran Cloud

## Endpoint: GET /v1/surah/{surah_number}

### Exemple: Sourate 112 (Al-Ikhlas)
URL: `http://api.alquran.cloud/v1/surah/112`

### Structure JSON
```json
{
  "code": 200,
  "status": "OK",
  "data": {
    "number": 112,
    "name": "سُورَةُ الإِخۡلَاصِ",
    "englishName": "Al-Ikhlaas",
    "numberOfAyahs": 4,
    "ayahs": [
      {
        "number": 6222,  // Numéro global dans le Coran
        "text": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ قُلۡ هُوَ ٱللَّهُ أَحَدٌ",
        "numberInSurah": 1  // Numéro du verset dans la Sourate
      },
      {
        "number": 6223,
        "text": "ٱللَّهُ ٱلصَّمَدُ",
        "numberInSurah": 2
      },
      {
        "number": 6224,
        "text": "لَمۡ یَلِدۡ وَلَمۡ یُولَدۡ",
        "numberInSurah": 3
      },
      {
        "number": 6225,
        "text": "وَلَمۡ یَكُن لَّهُۥ كُفُوًا أَحَدُۢ",
        "numberInSurah": 4
      }
    ]
  }
}
```

## Numéros d'Ayah pour l'Audio

Pour la Sourate 112:
- Verset 1: ayah number = 6222
- Verset 2: ayah number = 6223
- Verset 3: ayah number = 6224
- Verset 4: ayah number = 6225

URL audio: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/{ayah_number}.mp3`

## Solution pour le Bug

**Problème actuel**: Les numéros d'ayah sont codés en dur (6203-6206) au lieu de 6222-6225.

**Solution**: Utiliser la fonction `getFirstAyahNumber()` du fichier `quran-surahs.ts` pour calculer dynamiquement le numéro global de chaque verset.

Formule: `ayahNumber = getFirstAyahNumber(surahNumber) + (versetNumber - 1)`

Exemple pour Sourate 112, Verset 1:
- `getFirstAyahNumber(112)` retourne 6222
- Verset 1: 6222 + (1 - 1) = 6222 ✅
- Verset 2: 6222 + (2 - 1) = 6223 ✅
- Verset 3: 6222 + (3 - 1) = 6224 ✅
- Verset 4: 6222 + (4 - 1) = 6225 ✅
