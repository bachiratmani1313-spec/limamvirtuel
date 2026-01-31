# API AlQuran Cloud - Notes pour Page Lecture

## Base URLs
- https://api.alquran.cloud/v1/
- https://alquran.api.islamic.network
- https://alquran.api.alislam.ru (Russia)

## Endpoints Utiles

### 1. GET Edition - Lister les éditions disponibles
- **URL**: `http://api.alquran.cloud/v1/edition`
- **Filtres**:
  - `format`: 'text' ou 'audio'
  - `language`: Code langue (ex: 'fr' pour français, 'ar' pour arabe)
  - `type`: 'translation', 'versebyverse', 'tafsir'

**Exemple pour traduction française**:
```
http://api.alquran.cloud/v1/edition?format=text&language=fr&type=translation
```

### 2. GET Surah - Récupérer une Sourate complète
- **URL**: `http://api.alquran.cloud/v1/surah/{number}`
- **Paramètres**:
  - `{number}`: Numéro de la Sourate (1-114)
  - Peut ajouter `/edition/{identifier}` pour spécifier l'édition

**Exemples**:
- Texte arabe: `http://api.alquran.cloud/v1/surah/1` (utilise 'quran-uthmani' par défaut)
- Traduction française: `http://api.alquran.cloud/v1/surah/1/fr.hamidullah`

### 3. GET Multiple Editions (Arabe + Français)
- **URL**: `http://api.alquran.cloud/v1/surah/{number}/editions/{edition1},{edition2}`

**Exemple pour Al-Fatiha (arabe + français)**:
```
http://api.alquran.cloud/v1/surah/1/editions/quran-uthmani,fr.hamidullah
```

## Identifiants d'Éditions Importants

### Texte Arabe
- `quran-uthmani`: Script Uthmani (avec diacritiques)
- `quran-simple`: Arabe simple sans diacritiques
- `ar.alafasy`: Mishary Alafasy (audio)

### Traductions Françaises
- `fr.hamidullah`: Muhammad Hamidullah (la plus utilisée)
- `fr.leclerc`: Traduction de Leclerc

## Format de Réponse JSON

```json
{
  "code": 200,
  "status": "OK",
  "data": [
    {
      "number": 1,
      "name": "سُورَةُ ٱلْفَاتِحَةِ",
      "englishName": "Al-Faatiha",
      "englishNameTranslation": "The Opening",
      "revelationType": "Meccan",
      "ayahs": [
        {
          "number": 1,
          "text": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
          "numberInSurah": 1,
          "juz": 1,
          "manzil": 1,
          "page": 1,
          "ruku": 1,
          "hizbQuarter": 1,
          "sajda": false
        }
      ]
    }
  ]
}
```

## Plan d'Implémentation

1. **Récupérer les 114 Sourates** avec texte arabe + traduction française
2. **Afficher page par page** (1 Sourate = 1 page du livre)
3. **Animation de page qui tourne** entre les Sourates
4. **Son de page** quand on change de Sourate
5. **Mode Manuel/Automatique** pour navigation

## Exemple de Requête pour Page 1 (Al-Fatiha)
```javascript
const response = await fetch('http://api.alquran.cloud/v1/surah/1/editions/quran-uthmani,fr.hamidullah');
const data = await response.json();

// data.data[0] = Texte arabe
// data.data[1] = Traduction française
```
