// =========================================================
// I PANEL LLC — PRODUCT DATA
// Single source of truth for all products shown across the site.
// Update names, prices, images, and descriptions here only.
//
// NOTE ON PRICING: Exact retail prices were not supplied for this build.
// The prices below are clearly-marked DEMO placeholders so the shopping
// bag / checkout flow can be fully tested end-to-end. Replace `price`
// with confirmed pricing before launch (see isPlaceholder flag).
//
// NOTE ON IMAGES: No product photography was supplied. `image` points to
// a placeholder identifier rendered by <PlaceholderPanel /> until real
// photos are added to src/assets/images/products (or /accessories).
// =========================================================

export const CATEGORIES = {
  PANELS: "panels",
  ACCESSORIES: "accessories",
};

export const products = [
  // ---------------- I PANELS ----------------
  {
    id: "panel-01",
    name: "Prairie Panel",
    category: CATEGORIES.PANELS,
    shortDescription: "A clean, versatile panel suited to everyday interior projects.",
    description:
      "The Prairie Panel is a straightforward, versatile panel designed for interior projects that call for a clean, consistent surface. It's a practical starting point for most panel projects around the home.",
    price: 89,
    isPlaceholderPrice: true,
    image: "panel-01",
    featured: true,
    specifications: {
      // Left ready for confirmed data — do not display invented values.
      dimensions: "ADD_DIMENSIONS_HERE",
      material: "ADD_MATERIAL_HERE",
      finish: "ADD_FINISH_HERE",
    },
  },
  {
    id: "panel-02",
    name: "Ridgeline Panel",
    category: CATEGORIES.PANELS,
    shortDescription: "A textured panel that adds subtle depth to a room.",
    description:
      "The Ridgeline Panel introduces subtle texture and dimension, giving a room more visual depth without overwhelming the space. Popular for feature walls and accent areas.",
    price: 109,
    isPlaceholderPrice: true,
    image: "panel-02",
    featured: true,
    specifications: {
      dimensions: "ADD_DIMENSIONS_HERE",
      material: "ADD_MATERIAL_HERE",
      finish: "ADD_FINISH_HERE",
    },
  },
  {
    id: "panel-03",
    name: "Cascade Panel",
    category: CATEGORIES.PANELS,
    shortDescription: "A linear slat-style panel built for a warm, architectural look.",
    description:
      "The Cascade Panel uses a linear, slat-style layout to bring a warm, architectural feel to walls and built-ins. Works well as a single feature or repeated across a larger surface.",
    price: 129,
    isPlaceholderPrice: true,
    image: "panel-03",
    featured: true,
    specifications: {
      dimensions: "ADD_DIMENSIONS_HERE",
      material: "ADD_MATERIAL_HERE",
      finish: "ADD_FINISH_HERE",
    },
  },
  {
    id: "panel-04",
    name: "Harbor Panel",
    category: CATEGORIES.PANELS,
    shortDescription: "A durable panel suited to higher-traffic areas of the home.",
    description:
      "The Harbor Panel is built with higher-traffic areas in mind, offering a practical option for entryways, hallways, and other frequently used spaces.",
    price: 99,
    isPlaceholderPrice: true,
    image: "panel-04",
    featured: true,
    specifications: {
      dimensions: "ADD_DIMENSIONS_HERE",
      material: "ADD_MATERIAL_HERE",
      finish: "ADD_FINISH_HERE",
    },
  },

  // ---------------- ACCESSORIES ----------------
  {
    id: "acc-01",
    name: "Panel Mounting Clips (Pack of 12)",
    category: CATEGORIES.ACCESSORIES,
    shortDescription: "Clips designed to support a clean, secure panel install.",
    description:
      "A pack of mounting clips designed to help secure panels cleanly to the wall. A practical accessory for most panel installations.",
    price: 24,
    isPlaceholderPrice: true,
    image: "acc-01",
    featured: false,
    specifications: {
      packSize: "12 clips",
      compatibility: "ADD_COMPATIBILITY_HERE",
    },
  },
  {
    id: "acc-02",
    name: "Edge Trim Strips",
    category: CATEGORIES.ACCESSORIES,
    shortDescription: "Trim strips for finishing panel edges and corners.",
    description:
      "Edge trim strips give panel installations a finished, tidy edge along corners and transitions.",
    price: 19,
    isPlaceholderPrice: true,
    image: "acc-02",
    featured: false,
    specifications: {
      packSize: "ADD_PACK_SIZE_HERE",
      compatibility: "ADD_COMPATIBILITY_HERE",
    },
  },
  {
    id: "acc-03",
    name: "Panel Care Kit",
    category: CATEGORIES.ACCESSORIES,
    shortDescription: "A simple kit for keeping panels clean and well maintained.",
    description:
      "A simple care kit to help keep your panels looking their best over time. Includes basic cleaning and touch-up items.",
    price: 29,
    isPlaceholderPrice: true,
    image: "acc-03",
    featured: false,
    specifications: {
      contents: "ADD_CONTENTS_HERE",
    },
  },
  {
    id: "acc-04",
    name: "Adhesive Mounting Strips",
    category: CATEGORIES.ACCESSORIES,
    shortDescription: "An alternative mounting option for lightweight panel sections.",
    description:
      "Adhesive mounting strips offer an alternative installation method for lighter panel sections where clip mounting isn't required.",
    price: 15,
    isPlaceholderPrice: true,
    image: "acc-04",
    featured: false,
    specifications: {
      packSize: "ADD_PACK_SIZE_HERE",
      weightRating: "ADD_WEIGHT_RATING_HERE",
    },
  },
];

export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductsByCategory = (category) =>
  products.filter((p) => p.category === category);
export const getProductById = (id) => products.find((p) => p.id === id);

export default products;
