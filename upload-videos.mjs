import { storagePut } from "./server/storage.js";
import { createVideo } from "./server/db.js";
import { readdir } from "fs/promises";
import { readFile } from "fs/promises";
import { join } from "path";

const UPLOAD_DIR = "/home/ubuntu/upload";
const VIDEO_FILES = [
  "e4aec58e5093b233ca25ede2279d30df.mp4",
  "b4b10ddfcbf1105181d0d9e47043de09.mp4",
  "d37a70fa0cb14f6a75ab670e3d31a6e8.mp4",
  "469d44205fcd62ced7c3628d1e34277e.mp4",
  "789de81dbf9a8320818dada081711650.mp4",
  "5f032ecb768aba74b4b6dd68c6224b3d.mp4",
  "8e49b874d6cc7eece4131992e16e978b(2).mp4",
  "b1a1ba48e64f44dafc2d40c7454a14f0.mp4",
  "88f4629c55ec50617bac1fd688ac7b25.mp4",
  "4f5d216a525bc8589d62e66dbef25ce9.mp4",
  "de6614e742ffb797f3375c9ac0dc8bb2.mp4",
  "6c6ebb2f8ec1036332605c660cbc3468.mp4",
  "259f0fc11f9bc0561778818134ca2bb3.mp4",
  "d63520bb41aebc8cd1d640f25e13e989.mp4",
  "dd7b633fcb124ede12f574969089955d.mp4",
  "977a32062c05541e3eef79870ee7b3f8.mp4",
  "7398812460b8f81550f28497cdf78eaf.mp4",
  "9fc219984786dceb411065a9f060d33b.mp4",
  "c63540bb3518457a0a2b2c752eb09085.mp4",
  "4d4c93e8fc416f9ca45f0deacb30b20a.mp4",
  "e8f30482f109bc112d22e45384dfcd46.mp4",
  "5c35c790e8335994f7dc47f821ca70eb.mp4",
  "3ed6bafdc23f39bdf8aec8dc71344a9b.mp4",
  "4289dc025412552dff886f87199b4c83.mp4",
  "2025-12-24-033033309(1).mp4",
  "8e49b874d6cc7eece4131992e16e978b.mp4",
];

// Default categories (will be updated later)
const DEFAULT_CATEGORY = "lecons";

async function uploadVideos() {
  console.log(`📹 Starting upload of ${VIDEO_FILES.length} videos...`);
  
  for (let i = 0; i < VIDEO_FILES.length; i++) {
    const filename = VIDEO_FILES[i];
    const filepath = join(UPLOAD_DIR, filename);
    
    try {
      console.log(`\n[${i + 1}/${VIDEO_FILES.length}] Uploading: ${filename}`);
      
      // Read video file
      const videoBuffer = await readFile(filepath);
      console.log(`  📦 File size: ${(videoBuffer.length / 1024 / 1024).toFixed(2)} MB`);
      
      // Upload to S3
      const s3Key = `videos/educatifs/${Date.now()}-${filename}`;
      console.log(`  ☁️  Uploading to S3...`);
      const { url } = await storagePut(s3Key, videoBuffer, "video/mp4");
      console.log(`  ✅ Uploaded: ${url}`);
      
      // Create database entry
      const title = `Vidéo Éducative ${i + 1}`;
      const video = await createVideo({
        title,
        description: "Cours éducatif islamique",
        category: DEFAULT_CATEGORY,
        videoUrl: url,
        duration: null,
      });
      
      if (video) {
        console.log(`  💾 Database entry created (ID: ${video.id})`);
      } else {
        console.log(`  ⚠️  Failed to create database entry`);
      }
      
    } catch (error) {
      console.error(`  ❌ Error uploading ${filename}:`, error.message);
    }
  }
  
  console.log(`\n✅ Upload complete!`);
}

uploadVideos().catch(console.error);
