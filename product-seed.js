import fs from "fs/promises";
import path from "path";
import { File } from "node:buffer";

const MD_HEADINGS = [
  "## Product Overview",
  "## Why You'll Love It",
  "## Comfort & Fit",
  "## Style Highlights",
  "## Everyday Essential",
  "## Premium Features",
  "## Designed For Confidence",
  "## Key Benefits"
];

const MD_POINTS = [
  "Designed to provide all-day comfort without compromising style.",
  "Crafted from premium quality materials for durability and flexibility.",
  "Modern tailoring creates a flattering and confident silhouette.",
  "Versatile styling makes it suitable for multiple occasions.",
  "Comfort-focused construction allows unrestricted movement.",
  "Premium stitching enhances durability and long-term wear.",
  "Easy to pair with tops, shirts, and outerwear.",
  "Designed to complement contemporary fashion trends.",
  "Soft-touch fabric provides exceptional everyday comfort.",
  "A wardrobe essential that balances practicality and elegance.",
  "Thoughtfully designed for both casual and elevated looks.",
  "Maintains its appearance and comfort through repeated wear.",
  "Lightweight construction improves overall wearability.",
  "Created for women who value both fashion and functionality.",
  "Premium finishing details deliver a polished appearance.",
  "Suitable for year-round styling and versatility.",
  "Fashion-forward design inspired by modern lifestyles.",
  "Built to support confidence and comfort throughout the day.",
  "Timeless styling ensures lasting appeal.",
  "A dependable choice for everyday fashion needs."
];

const MD_QUOTES = [
  "Confidence starts with comfort.",
  "Designed for movement, built for style.",
  "Fashion and functionality in perfect balance.",
  "Effortless style for everyday life.",
  "Comfort that moves with you.",
  "Made to fit your lifestyle beautifully."
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomMany(arr, count) {
  return [...arr]
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
}

function generateMarkdownDescription(title) {
  return `
# ${title}

${random(MD_HEADINGS)}

${randomMany(MD_POINTS, 4)
  .map(item => `- ${item}`)
  .join("\n")}

${random(MD_HEADINGS)}

${randomMany(MD_POINTS, 4)
  .map(item => `- ${item}`)
  .join("\n")}

### Styling Notes

${randomMany(MD_POINTS, 2)
  .map(item => `- ${item}`)
  .join("\n")}

> ${random(MD_QUOTES)}
`.trim().slice(0, 950);
}


const bottomCategories = [
  {
    alias: "bottom-skinny-jeans",
    prefix: "SJ",
    names: [
      "Classic Skinny Jeans",
      "Premium Skinny Jeans",
      "Modern Skinny Jeans",
      "Stretch Skinny Jeans",
      "Everyday Skinny Jeans",
      "Urban Skinny Jeans"
    ]
  },

  {
    alias: "bottom-wide-leg",
    prefix: "WL",
    names: [
      "Classic Wide Leg Pants",
      "Premium Wide Leg Pants",
      "Relaxed Wide Leg Pants",
      "Modern Wide Leg Pants",
      "Elegant Wide Leg Pants",
      "Comfort Wide Leg Pants"
    ]
  },

  {
    alias: "bottom-cargo",
    prefix: "CG",
    names: [
      "Utility Cargo Pants",
      "Modern Cargo Pants",
      "Premium Cargo Pants",
      "Street Cargo Pants",
      "Relaxed Cargo Pants",
      "Urban Cargo Pants"
    ]
  },

  {
    alias: "bottom-leggings",
    prefix: "LG",
    names: [
      "Classic Leggings",
      "Premium Leggings",
      "Comfort Leggings",
      "Performance Leggings",
      "Everyday Leggings",
      "Active Leggings"
    ]
  },

  {
    alias: "bottom-straight-fit",
    prefix: "SF",
    names: [
      "Classic Straight Fit Jeans",
      "Premium Straight Fit Jeans",
      "Modern Straight Fit Jeans",
      "Everyday Straight Fit Jeans",
      "Urban Straight Fit Jeans",
      "Comfort Straight Fit Jeans"
    ]
  }
];

const COLORS = [
  "black",
  "white",
  "blue",
  "navy",
  "gray",
  "beige",
  "brown",
  "olive",
  "khaki",
  "green"
];

const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL"
];

// function random(arr) {
//   return arr[Math.floor(Math.random() * arr.length)];
// }



const API_URL = "http://localhost:3000/api/postProduct";

async function seedWomenBottoms() {
  let imageNumber = 1;

  for (const category of bottomCategories) {
    for (let i = 0; i < category.names.length; i++) {

      const title = category.names[i];

      try {

        const imagePath = path.join(
          process.cwd(),
          "public",
          "seed",
          "bottoms",
          `${imageNumber}.jpg`
        );

        const imageBuffer =
          await fs.readFile(imagePath);

        const formData = new FormData();

        const color = random(COLORS);

        const price =
          799 + Math.floor(Math.random() * 2200);

        const mrp =
          price + 500 + Math.floor(Math.random() * 1500);

        formData.append(
          "title",
          title
        );

        formData.append(
          "description",
          generateMarkdownDescription(title)
        );

        formData.append(
          "price",
          String(price)
        );

        formData.append(
          "mrp",
          String(mrp)
        );

        formData.append(
          "off",
          String(
            Math.round(
              ((mrp - price) / mrp) * 100
            )
          )
        );

        formData.append(
          "stock",
          String(
            10 + Math.floor(Math.random() * 90)
          )
        );

        formData.append(
          "category",
          "women"
        );

        formData.append(
          "subcategory",
          category.alias
        );

        formData.append(
          "skuid",
          `${category.prefix}-${String(i + 1).padStart(3, "0")}`
        );

        formData.append(
          "colors",
          color
        );

        formData.append(
          "color",
          color
        );

        SIZES.forEach(size => {
          formData.append(
            "sizes",
            size
          );
        });

        formData.append(
          "imageColors",
          color
        );

        formData.append(
          "img1",
          new File(
            [imageBuffer],
            `${imageNumber}.jpg`,
            {
              type: "image/jpeg"
            }
          )
        );

        const response =
          await fetch(
            API_URL,
            {
              method: "POST",
              body: formData
            }
          );

        const data =
          await response.json();

        console.log(
          `${imageNumber}/30`,
          title,
          data.success
            ? "✅ Uploaded"
            : data
        );

      } catch (err) {

        console.error(
          `❌ Failed Product ${imageNumber}`,
          err.message
        );

      }

      imageNumber++;
    }
  }

  console.log(
    "🎉 All Women Bottoms Seeded"
  );
}

seedWomenBottoms();