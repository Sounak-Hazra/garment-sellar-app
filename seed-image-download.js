import fs from "fs/promises";
import path from "path";

const IMAGE_URLS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200",
  "https://images.unsplash.com/photo-1512310604669-443f26c35f52?w=1200",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1200",
  "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1200",
  "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=1200",

  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57?w=1200",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",

  "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=1200",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200",
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200",
  "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1200",
  "https://images.unsplash.com/photo-1512310604669-443f26c35f52?w=1200",

  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57?w=1200",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1200",
  "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=1200",

  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200",
  "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=1200",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200",
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200",
  "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1200"
];
const dir = path.join(process.cwd(), "public", "seed", "bottoms");

await fs.mkdir(dir, { recursive: true });

for (let i = 0; i < IMAGE_URLS.length; i++) {
    try {
        const response = await fetch(IMAGE_URLS[i]);

        if (!response.ok) {
            console.log(
                `❌ FAILED IMAGE ${i + 1}: ${IMAGE_URLS[i]}`
            );
            continue;
        }

        const contentType = response.headers.get("content-type");

        const ext = contentType?.includes("png")
            ? "png"
            : contentType?.includes("webp")
                ? "webp"
                : "jpg";

        const buffer = Buffer.from(await response.arrayBuffer());

        await fs.writeFile(
            path.join(dir, `${i + 1}.${ext}`),
            buffer
        );

        console.log(`Downloaded ${i + 1}.${ext}`);
    } catch (err) {
        console.log(
            `❌ FAILED IMAGE ${i + 1}:`,
            err.message
        );
    }
}