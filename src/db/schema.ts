import { pgTable, serial, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sku: text("sku"),
  name: text("name").notNull(),
  price: integer("price").notNull().default(5000),
  category: text("category").notNull(), // hoodies | tshirt | pants | ensemble
  image: text("image").notNull(),
  colors: jsonb("colors").$type<string[]>().default([]),
  colorImages: jsonb("color_images").$type<Record<string, string>>().default({}),
  sizes: jsonb("sizes").$type<string[]>().default([]),
  galleryImages: jsonb("gallery_images").$type<Array<{ label: string; image: string }>>().default([]),
  badge: text("badge").default(""),
  description: text("description").default(
    "Premium streetwear piece — high quality, comfort, limited drop. Made for those who move different."
  ),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  wilaya: text("wilaya").notNull(),
  commune: text("commune").notNull(),
  address: text("address").notNull(),
  total: integer("total").notNull(),
  deliveryMode: text("delivery_mode").notNull().default("home"), // home | desk
  deliveryFee: integer("delivery_fee").notNull().default(0),
  status: text("status").notNull().default("new"), // new | confirmed | shipped | delivered | cancelled
  rawMessage: text("raw_message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id),
  productId: integer("product_id"),
  productName: text("product_name").notNull(),
  price: integer("price").notNull(),
  qty: integer("qty").notNull().default(1),
  size: text("size").default("L"),
  color: text("color"),
});

export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

export const GOTHIC_SET_IMAGES = {
  Black: "https://i.postimg.cc/pXZwk93d/IMG-20261225-WA0073.jpg",
  Grey: "https://i.postimg.cc/JnZgXtj9/1791638810551.jpg",
};

export const STREET_SET_IMAGES = {
  Black: "https://i.postimg.cc/D039p12Q/1791638710874.jpg",
  Grey: "https://i.postimg.cc/MZDw3rQH/1791638773715.jpg",
};

export const PONY_SET_IMAGES = {
  Black: "https://i.postimg.cc/vZyNRQFS/1791638896353.jpg",
  Grey: "https://i.postimg.cc/vmH2B3mW/1791638887739.jpg",
};

export const GOTHIC_ZIP_VARIANTS = {
  "KV-H08": {
    color: "Black",
    image: "https://i.postimg.cc/T3m5b6KG/file-00000000a1b082109280a60869419eaf.png",
    preview: "gothic-zip-black",
  },
  "KV-H13": {
    color: "Grey",
    image: "https://i.postimg.cc/pdJ90JQB/1791201009919.jpg",
    preview: "gothic-zip-grey",
  },
};

export const PONY_ZIP_VARIANTS = {
  "KV-H09": {
    color: "Grey",
    image: "https://i.postimg.cc/CK71CLYQ/file-000000008eb882108c62e1ab8b15a4d8.png",
    preview: "pony-zip-grey",
  },
  "KV-H12": {
    color: "Black",
    image: "https://i.postimg.cc/mgQhDynG/1791201005923.jpg",
    preview: "pony-zip-black",
  },
};

// The grey hoodies differ by the logo, so the order color includes both details.
export const SAV_ZIP_VARIANTS = {
  "KV-H06": {
    color: "Grey / White Logo",
    image: "https://i.postimg.cc/SKkFG6xK/IMG-20261225-WA0052.jpg",
    preview: "sav-grey-white",
  },
  "KV-H10": {
    color: "Black / White Logo",
    image: "https://i.postimg.cc/fT1MYSdH/file-000000003e2c82109f77f807a82336cb.png",
    preview: "sav-black-white",
  },
  "KV-H11": {
    color: "Grey / Black Logo",
    image: "https://i.postimg.cc/hGBg5Fpv/file-00000000a1ac81f4bf5326f8b6bba078.png",
    preview: "sav-grey-black",
  },
};

function hoodiePhotos(variants: Record<string, { color: string; image: string }>) {
  const options = Object.values(variants);
  return {
    image: options[0].image,
    colors: options.map((v) => v.color),
    colorImages: Object.fromEntries(options.map((v) => [v.color, v.image])),
  };
}



export const MONEY_TSHIRT_VIEWS = [
  { label: "Front", image: "/products/tshirt-money-front.jpg" },
  { label: "Back", image: "/products/tshirt-money-back.jpg" },
];

export const SEED_PRODUCTS: Array<{
  sku: string;
  name: string;
  price: number;
  category: string;
  image: string;
  colors?: string[];
  colorImages?: Record<string, string>;
  sizes?: string[];
  galleryImages?: Array<{ label: string; image: string }>;
}> = [
  {
    sku: "KV-H01",
    name: "Oversized hoodie",
    price: 3400,
    category: "hoodies",
    image: "https://i.postimg.cc/k43nDx70/IMG-20261220-WA0347.jpg",
    colors: ["Black", "Navy Blue", "Pink", "Sky Blue", "Dark Brown"],
    colorImages: {
      Black: "https://i.postimg.cc/k43nDx70/IMG-20261220-WA0347.jpg",
      "Navy Blue": "https://i.postimg.cc/pdnW20Mp/file-00000000eed481f4a134dab1e21dcd1c.png",
      Pink: "https://i.postimg.cc/pLrVSW0r/file-00000000dc8082109d73627e447b1dec.png",
      "Sky Blue": "https://i.postimg.cc/zf9fWsF0/file-00000000e49481f4b656db12c5baaefb.png",
      "Dark Brown": "https://i.postimg.cc/vTyH25jV/file-000000002d5081f484faf439087f6bb7.png",
    },
  },
  { sku: "KV-H02", name: "Good Ideas oversized hoodie", price: 4400, category: "hoodies", image: "https://i.postimg.cc/h4YSNWdv/IMG-20261220-WA0002.jpg", colors: ["Black", "White"] },
  {
    sku: "KV-H03",
    name: "Synical Oversized Hoodie",
    price: 4500,
    category: "hoodies",
    image: "https://i.postimg.cc/Xv6K8z8m/IMG-20261220-WA0341.jpg",
    colors: ["Pink", "Navy Blue", "Sky Blue", "Black"],
    colorImages: {
      Pink: "https://i.postimg.cc/Xv6K8z8m/IMG-20261220-WA0341.jpg",
      "Navy Blue": "https://i.postimg.cc/44Q0hzJz/file-000000001f8c8246a702e7ce3de9db2c.png",
      "Sky Blue": "https://i.postimg.cc/Wz8fLP9Z/1797872135458.jpg",
      Black: "https://i.postimg.cc/HxQhzMbm/1797872120237.jpg",
    },
  },
  { sku: "KV-H04", name: "KV-H04 — Black Zip Hoodie", price: 4500, category: "hoodies", image: "https://i.postimg.cc/GmbRSxp7/IMG-20261220-WA0343.jpg" },
  {
    sku: "KV-H06",
    name: "STWD. Veste",
    price: 3200,
    category: "hoodies",
    ...hoodiePhotos(SAV_ZIP_VARIANTS),
  },
  { sku: "KV-H07", name: "STWD. Oversized hoodie", price: 4200, category: "hoodies", image: "https://i.postimg.cc/wx1HZkp9/IMG-20261220-WA0006.jpg" },
  { sku: "KV-P01", name: "KV-P01 — Drowning Pants", price: 3900, category: "pants", image: "https://i.postimg.cc/nV9rBxMZ/IMG-20261220-WA0005.jpg" },
  { sku: "KV-P02", name: "Stussy Baggy jooger", price: 3300, category: "pants", image: "https://i.postimg.cc/mrSLnPYr/IMG-20261220-WA0001.jpg", colors: ["Black", "White"] },
  { sku: "KV-P03", name: "Dreams Future baggy jogger", price: 3900, category: "pants", image: "https://i.postimg.cc/66CwBpy1/IMG-20260905-WA0004(3).jpg" },
  { sku: "KV-P04", name: "KV-P04 — Blossom Pants", price: 4900, category: "pants", image: "https://i.postimg.cc/7YXFLGDY/IMG-20261220-WA0010.jpg" },
  { sku: "KV-P05", name: "Baggy jogger", price: 3900, category: "pants", image: "https://i.postimg.cc/1tBNHHmS/IMG-20261225-WA0056.jpg" },
  { sku: "KV-P06", name: "Baggy jogger", price: 3900, category: "pants", image: "https://i.postimg.cc/kGVYPDhK/Save-Clip-App-955049702-18091799216532556-6245047648464619150-n.jpg" },
  { sku: "KV-P07", name: "Spider noir Baggy jogger", price: 3700, category: "pants", image: "https://i.postimg.cc/2ytX4v6m/IMG-20261220-WA0008.jpg" },
  { sku: "KV-S01", name: "STWD. ensemble", price: 5900, category: "ensemble", image: "https://i.postimg.cc/fT1J7hb5/file-00000000064881f4ab77c88356d38c99.png", colors: ["Black", "White"] },
  {
    sku: "KV-H08",
    name: "Synical zipup oversized",
    price: 3900,
    category: "hoodies",
    ...hoodiePhotos(GOTHIC_ZIP_VARIANTS),
  },
  {
    sku: "KV-H09",
    name: "KV-H09 — Pony Zip Hoodie Grey",
    price: 3200,
    category: "hoodies",
    ...hoodiePhotos(PONY_ZIP_VARIANTS),
  },
  { sku: "KV-H10", name: "STWD. Veste", price: 3200, category: "hoodies", image: SAV_ZIP_VARIANTS["KV-H10"].image },
  { sku: "KV-H11", name: "STWD. Veste", price: 3200, category: "hoodies", image: SAV_ZIP_VARIANTS["KV-H11"].image },
  { sku: "KV-H12", name: "KV-H12 — Pony Zip Hoodie Black", price: 3200, category: "hoodies", image: PONY_ZIP_VARIANTS["KV-H12"].image },
  { sku: "KV-H13", name: "Synical zipup oversized", price: 3900, category: "hoodies", image: GOTHIC_ZIP_VARIANTS["KV-H13"].image },
  {
    sku: "KV-S03",
    name: "Synical ensemble oversize",
    price: 6900,
    category: "ensemble",
    image: GOTHIC_SET_IMAGES.Black,
    colors: Object.keys(GOTHIC_SET_IMAGES),
    colorImages: GOTHIC_SET_IMAGES,
  },
  { sku: "KV-S04", name: "Synical ensemble oversize", price: 6900, category: "ensemble", image: GOTHIC_SET_IMAGES.Grey },
  {
    sku: "KV-S05",
    name: "Stussy ensemble oversize",
    price: 6900,
    category: "ensemble",
    image: STREET_SET_IMAGES.Black,
    colors: Object.keys(STREET_SET_IMAGES),
    colorImages: STREET_SET_IMAGES,
  },
  { sku: "KV-S06", name: "Stussy ensemble oversize", price: 6900, category: "ensemble", image: STREET_SET_IMAGES.Grey },
  { sku: "KV-P08", name: "KV-P08 — Grey OCS Baggy Pants", price: 3900, category: "pants", image: "https://i.postimg.cc/FshwzfvM/Save-Clip-App-958103954-18092269745532556-2101135892085765960-n.jpg" },
  {
    sku: "KV-S07",
    name: "Polo oversize ensemble",
    price: 6900,
    category: "ensemble",
    image: PONY_SET_IMAGES.Black,
    colors: Object.keys(PONY_SET_IMAGES),
    colorImages: PONY_SET_IMAGES,
  },
  { sku: "KV-S08", name: "Polo oversize ensemble", price: 6900, category: "ensemble", image: PONY_SET_IMAGES.Grey },
  {
    sku: "KV-T01",
    name: "Money T-shirt oversized",
    price: 1800,
    category: "tshirt",
    image: MONEY_TSHIRT_VIEWS[0].image,
    sizes: ["S", "M"],
    galleryImages: MONEY_TSHIRT_VIEWS,
  },
  {
    sku: "KV-T02",
    name: "T-shirt polo oversized",
    price: 1800,
    category: "tshirt",
    image: "/products/tshirt-pony-white.jpg",
    sizes: ["S", "M"],
  },
];
