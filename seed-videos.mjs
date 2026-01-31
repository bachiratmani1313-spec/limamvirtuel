import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Connect to database
const db = new Database(join(__dirname, ".wrangler/state/v3/d1/miniflare-D1DatabaseObject/db.sqlite"));

// Videos data
const videos = [
  // Coran & Sourates (5 vidéos)
  {
    title: "L'Histoire du Prophète Muhammad ﷺ - Version Complète",
    description: "Biographie complète et détaillée du Prophète de l'Islam, de sa naissance à La Mecque jusqu'à son dernier sermon.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/9CKf7PkPmgI",
  },
  {
    title: "Tafsir Sourate Al-Fatiha - Explication Complète",
    description: "Explication détaillée de la Sourate Al-Fatiha, la mère du Coran. Signification de chaque verset et enseignements.",
    category: "coran",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Tafsir Sourate Al-Baqarah - Introduction",
    description: "Introduction à la plus longue Sourate du Coran. Contexte de révélation et thèmes principaux.",
    category: "coran",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Les Noms d'Allah (Asma ul Husna)",
    description: "Découvrez les 99 noms d'Allah et leur signification profonde. Renforcer votre connexion avec le Créateur.",
    category: "foi",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Tafsir Sourate Yusuf - L'Histoire du Prophète Joseph",
    description: "L'histoire complète du Prophète Yusuf (Joseph) : patience, épreuves et triomphe final.",
    category: "coran",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  
  // Prophète Mohammed ﷺ (5 vidéos)
  {
    title: "La Naissance du Prophète ﷺ - Année de l'Éléphant",
    description: "Les événements miraculeux entourant la naissance du Prophète Muhammad ﷺ à La Mecque.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "La Première Révélation - Grotte de Hira",
    description: "Le moment où l'ange Jibril est apparu au Prophète ﷺ dans la grotte de Hira avec les premiers versets du Coran.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "L'Hégire - Migration à Médine",
    description: "L'émigration historique du Prophète ﷺ de La Mecque à Médine et la fondation de la première société islamique.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Le Dernier Sermon du Prophète ﷺ",
    description: "Les enseignements finaux du Prophète ﷺ lors du pèlerinage d'adieu : égalité, justice et fraternité.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Les Miracles du Prophète Muhammad ﷺ",
    description: "Les miracles authentiques rapportés dans les Hadiths : la lune fendue, l'eau jaillissant de ses doigts, etc.",
    category: "prophete",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  
  // Les Anges (4 vidéos)
  {
    title: "Jibril (Gabriel) - L'Ange de la Révélation",
    description: "Le rôle de l'ange Jibril dans la transmission du Coran au Prophète Muhammad ﷺ.",
    category: "anges",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Mikail (Michel) - L'Ange de la Subsistance",
    description: "Mikail et son rôle dans la distribution de la pluie, de la nourriture et des bénédictions d'Allah.",
    category: "anges",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Israfil - L'Ange de la Trompette",
    description: "Israfil et son rôle dans l'annonce du Jour du Jugement en soufflant dans la trompette.",
    category: "anges",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Les Anges Gardiens - Raqib et Atid",
    description: "Les deux anges qui enregistrent toutes nos actions : bonnes et mauvaises.",
    category: "anges",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  
  // Foi & Croyances (4 vidéos)
  {
    title: "Les 6 Piliers de la Foi (Iman)",
    description: "Explication détaillée des 6 piliers de la foi : Allah, Anges, Livres, Prophètes, Jour Dernier, Destin.",
    category: "foi",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Tawhid - L'Unicité d'Allah",
    description: "Le concept fondamental de l'Islam : l'unicité d'Allah et l'interdiction de l'associationnisme (Shirk).",
    category: "foi",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Le Jour du Jugement - Yawm al-Qiyamah",
    description: "Les signes de la fin des temps, la résurrection et le jugement final devant Allah.",
    category: "foi",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Le Destin (Al-Qadar) - Comprendre la Prédestination",
    description: "Comment concilier le libre arbitre et la prédestination divine selon les enseignements islamiques.",
    category: "foi",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  
  // Histoires des Sahabas (4 vidéos)
  {
    title: "Abu Bakr As-Siddiq - Le Premier Calife",
    description: "L'histoire du meilleur ami du Prophète ﷺ et premier calife de l'Islam.",
    category: "sahabas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Omar ibn Al-Khattab - Le Juste",
    description: "La vie d'Omar, le deuxième calife connu pour sa justice et sa force dans la foi.",
    category: "sahabas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Othman ibn Affan - Le Généreux",
    description: "L'histoire du troisième calife qui a compilé le Coran et était connu pour sa générosité.",
    category: "sahabas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Ali ibn Abi Talib - Le Lion d'Allah",
    description: "La vie du quatrième calife, cousin et gendre du Prophète ﷺ, connu pour son courage et sa sagesse.",
    category: "sahabas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  
  // Leçons de Vie (4 vidéos)
  {
    title: "La Patience (Sabr) en Islam",
    description: "L'importance de la patience face aux épreuves et comment la développer selon le Coran et la Sunnah.",
    category: "lecons",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "La Gratitude (Shukr) - Remercier Allah",
    description: "Comment cultiver la gratitude envers Allah dans tous les aspects de notre vie quotidienne.",
    category: "lecons",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "Le Bon Comportement (Akhlaq) en Islam",
    description: "Les enseignements du Prophète ﷺ sur la moralité, l'honnêteté et le bon caractère.",
    category: "lecons",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
  {
    title: "La Confiance en Allah (Tawakkul)",
    description: "Comment placer sa confiance en Allah tout en faisant les efforts nécessaires dans la vie.",
    category: "lecons",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
  },
];

// Insert videos
console.log("🎬 Ajout des 26 vidéos dans la base de données...\n");

const insertStmt = db.prepare(`
  INSERT INTO videos (title, description, category, videoUrl, viewCount, createdAt, updatedAt)
  VALUES (?, ?, ?, ?, 0, datetime('now'), datetime('now'))
`);

let count = 0;
for (const video of videos) {
  try {
    insertStmt.run(video.title, video.description, video.category, video.videoUrl);
    count++;
    console.log(`✅ ${count}. ${video.title}`);
  } catch (error) {
    console.error(`❌ Erreur pour "${video.title}":`, error.message);
  }
}

console.log(`\n🎉 ${count} vidéos ajoutées avec succès !`);

db.close();
