# API Aladhan - Documentation

## Endpoint Principal
```
GET https://api.aladhan.com/v1/timingsByCity?city={city}&country={country}&method={method}
```

## Exemple pour Paris
```
https://api.aladhan.com/v1/timingsByCity?city=Paris&country=France&method=2
```

## Réponse JSON (25 décembre 2025)
```json
{
  "code": 200,
  "status": "OK",
  "data": {
    "timings": {
      "Fajr": "07:06",
      "Sunrise": "08:43",
      "Dhuhr": "12:51",
      "Asr": "14:41",
      "Sunset": "16:59",
      "Maghrib": "16:59",
      "Isha": "18:36",
      "Imsak": "06:56",
      "Midnight": "00:51",
      "Firstthird": "22:13",
      "Lastthird": "03:28"
    },
    "date": {
      "readable": "25 Dec 2025",
      "timestamp": "1766642400",
      "hijri": {
        "date": "05-07-1447",
        "day": "5",
        "month": {
          "number": 7,
          "en": "Rajab",
          "ar": "رَجَب"
        },
        "year": "1447"
      }
    },
    "meta": {
      "latitude": 8.8888888,
      "longitude": 7.7777777,
      "timezone": "Europe/Paris",
      "method": {
        "id": 2,
        "name": "Islamic Society of North America (ISNA)"
      }
    }
  }
}
```

## Horaires de Prière Extraits
- **Fajr**: 07:06
- **Dhuhr**: 12:51
- **Asr**: 14:41
- **Maghrib**: 16:59
- **Isha**: 18:36

## Paramètres
- `city`: Nom de la ville (ex: Paris)
- `country`: Nom du pays (ex: France)
- `method`: Méthode de calcul (2 = ISNA)

## Méthodes de Calcul Disponibles
- 0: Shia Ithna-Ashari
- 1: University of Islamic Sciences, Karachi
- 2: Islamic Society of North America (ISNA)
- 3: Muslim World League (MWL)
- 4: Umm al-Qura, Makkah
- 5: Egyptian General Authority of Survey
- 7: Institute of Geophysics, University of Tehran
- 8: Gulf Region
- 9: Kuwait
- 10: Qatar
- 11: Majlis Ugama Islam Singapura, Singapore
- 12: Union Organization islamic de France
- 13: Diyanet İşleri Başkanlığı, Turkey
- 14: Spiritual Administration of Muslims of Russia

## Endpoint avec Coordonnées GPS
```
GET https://api.aladhan.com/v1/timings/{timestamp}?latitude={lat}&longitude={lng}&method={method}
```

## Notes d'Implémentation
1. Utiliser `method=2` (ISNA) par défaut
2. Récupérer les horaires quotidiennement
3. Déclencher l'Adhan aux heures exactes
4. Géolocalisation automatique via browser API
5. Fallback sur Paris si géolocalisation échoue
