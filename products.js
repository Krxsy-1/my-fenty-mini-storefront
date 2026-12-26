// Every product, price and shade lives here. Change a price once and it
// updates on the home page, the product page and in the cart.
const BRAND = "Petalune";

// cover = the product shown on the home page card
const CATEGORIES = {
  gloss:       { title: "Lip gloss",   page: "lipstick.htm",    cover: "gloss-cherry", blurb: "High shine that stays comfortable." },
  lipstick:    { title: "Lipstick",    page: "lipstain.htm",    cover: "lipstick-ruby", blurb: "Bold color with a soft satin finish." },
  highlighter: { title: "Highlighter", page: "highlighter.htm", cover: "highlighter-rose", blurb: "Light for cheekbones, lids and collarbones." },
  foundation:  { title: "Foundation",  page: "foundation.htm",  cover: "foundation-390", blurb: "Full coverage in deep, rich shades." },
  tint:        { title: "Skin tint",   page: "skintint.htm",    cover: "tint-20", blurb: "Light coverage for everyday wear." },
  skincare:    { title: "Skin care",   page: "skincare.htm",    cover: "skin-bundle", blurb: "Cleanse, tone and hydrate, morning and night." },
  mascara:     { title: "Mascara",     page: "mascara.html",    cover: "mascara-volume", blurb: "Volume and curl for a dramatic eye." },
  contour:     { title: "Contour",     page: "contour.html",    cover: "contour-suede", blurb: "A cream stick that defines and blends." },
  bronzer:     { title: "Bronzer",     page: "bronzer.html",    cover: "bronzer-latte", blurb: "Cream bronzer that brings back warmth." }
};

// art = which drawing to use (see art.js), color = the shade shown in it
const PRODUCTS = [
  { id: "gloss-lavender",   category: "gloss", name: "Plumping Gloss in Lavender Haze",  price: 42, art: "gloss", color: "#b79ad6" },
  { id: "gloss-cherry",     category: "gloss", name: "Plumping Gloss in Cherry Pop",     price: 42, art: "gloss", color: "#a3132f" },
  { id: "gloss-pink",       category: "gloss", name: "Plumping Gloss in Pink Static",    price: 42, art: "gloss", color: "#ee86a8" },
  { id: "gloss-glow",       category: "gloss", name: "Plumping Gloss in Bare Glow",      price: 42, art: "gloss", color: "#c98579" },
  { id: "gloss-fuchsia",    category: "gloss", name: "Plumping Gloss in Fuchsia Rush",   price: 42, art: "gloss", color: "#cf1f7c" },
  { id: "gloss-cocoa",      category: "gloss", name: "Plumping Gloss in Hot Cocoa",      price: 42, art: "gloss", color: "#6b3426" },
  { id: "gloss-lemon",      category: "gloss", name: "Plumping Gloss in Lemon Ice",      price: 42, art: "gloss", color: "#ecd866" },
  { id: "gloss-clear",      category: "gloss", name: "Plumping Gloss in Clear Water",    price: 42, art: "gloss", color: "#d5e4ee" },
  { id: "gloss-red",        category: "gloss", name: "Everyday Gloss in Front Row Red",  price: 38, art: "gloss", color: "#c4203a" },
  { id: "gloss-champagne",  category: "gloss", name: "Everyday Gloss in Champagne",      price: 38, art: "gloss", color: "#e3bfa6" },
  { id: "gloss-rose",       category: "gloss", name: "Everyday Gloss in Sweet Rose",     price: 38, art: "gloss", color: "#d9627f" },

  { id: "lipstick-ruby",    category: "lipstick", name: "Satin Lipstick in Ruby",       price: 20, art: "lipstick", color: "#b01230" },
  { id: "lipstick-mauve",   category: "lipstick", name: "Satin Lipstick in Mauve",      price: 20, art: "lipstick", color: "#a5647c" },
  { id: "lipstick-peony",   category: "lipstick", name: "Satin Lipstick in Peony",      price: 20, art: "lipstick", color: "#e0557f" },
  { id: "lipstick-nude",    category: "lipstick", name: "Satin Lipstick in Soft Nude",  price: 20, art: "lipstick", color: "#b97a69" },
  { id: "lipstick-plum",    category: "lipstick", name: "Satin Lipstick in Plum",       price: 20, art: "lipstick", color: "#66204a" },

  { id: "highlighter-ice",     category: "highlighter", name: "Glow Veil in Ice",                price: 25, art: "compact", color: "#dfe3ee" },
  { id: "highlighter-violet",  category: "highlighter", name: "Glow Veil in Violet",             price: 25, art: "compact", color: "#cdbbe2" },
  { id: "highlighter-rose",    category: "highlighter", name: "Glow Veil in Rose",               price: 25, art: "compact", color: "#f0b7c3" },
  { id: "highlighter-duo-1",   category: "highlighter", name: "Glow Duo in Moonlight and Ember", price: 63, art: "duo", color: "#efdcc6", color2: "#e79a86" },
  { id: "highlighter-duo-2",   category: "highlighter", name: "Glow Duo in Ginger and Copper",   price: 63, art: "duo", color: "#dca878", color2: "#b5694a" },
  { id: "highlighter-duo-3",   category: "highlighter", name: "Glow Duo in Petal and Gold",      price: 63, art: "duo", color: "#f0c3cb", color2: "#dcb865" },

  { id: "foundation-450", category: "foundation", name: "Soft Matte Foundation, shade 450", price: 30, art: "pump", color: "#5a3524" },
  { id: "foundation-390", category: "foundation", name: "Soft Matte Foundation, shade 390", price: 30, art: "pump", color: "#96613f" },
  { id: "foundation-360", category: "foundation", name: "Soft Matte Foundation, shade 360", price: 30, art: "pump", color: "#a9714b" },
  { id: "foundation-410", category: "foundation", name: "Soft Matte Foundation, shade 410", price: 30, art: "pump", color: "#875436" },
  { id: "foundation-440", category: "foundation", name: "Soft Matte Foundation, shade 440", price: 30, art: "pump", color: "#663d29" },
  { id: "foundation-430", category: "foundation", name: "Soft Matte Foundation, shade 430", price: 30, art: "pump", color: "#74462f" },

  { id: "tint-20", category: "tint", name: "Blurring Skin Tint, shade 20", price: 54, art: "tube", color: "#8d5a3c" },
  { id: "tint-17", category: "tint", name: "Blurring Skin Tint, shade 17", price: 54, art: "tube", color: "#a87150" },
  { id: "tint-11", category: "tint", name: "Blurring Skin Tint, shade 11", price: 54, art: "tube", color: "#cf9f79" },
  { id: "tint-21", category: "tint", name: "Blurring Skin Tint, shade 21", price: 54, art: "tube", color: "#7d4d33" },
  { id: "tint-24", category: "tint", name: "Blurring Skin Tint, shade 24", price: 54, art: "tube", color: "#57331f" },
  { id: "tint-19", category: "tint", name: "Blurring Skin Tint, shade 19", price: 54, art: "tube", color: "#996444" },
  { id: "tint-12", category: "tint", name: "Blurring Skin Tint, shade 12", price: 54, art: "tube", color: "#c69470" },

  { id: "skin-oil-cherry",   category: "skincare", name: "Cherry Lip Oil",               price: 15,  art: "gloss",  color: "#d2374f" },
  { id: "skin-oil-black",    category: "skincare", name: "Black Cherry Lip Oil",         price: 15,  art: "gloss",  color: "#5c1430" },
  { id: "skin-cleanser",     category: "skincare", name: "Daily Cream Cleanser",         price: 25,  art: "tube",   color: "#cbb8dc" },
  { id: "skin-toner",        category: "skincare", name: "Pore Refining Toner Serum",    price: 28,  art: "bottle", color: "#a9c6d8" },
  { id: "skin-moisturizer",  category: "skincare", name: "Invisible Day Moisturizer",    price: 35,  art: "pump",   color: "#dccbe0" },
  { id: "skin-night",        category: "skincare", name: "Overnight Recovery Gel Cream", price: 40,  art: "jar",    color: "#9f8cc4" },
  { id: "skin-eye",          category: "skincare", name: "Brightening Eye Gel Cream",    price: 32,  art: "eye",    color: "#e6a9ba" },
  { id: "skin-bundle",       category: "skincare", name: "Full-size Starter Bundle",     price: 117, art: "bundle", color: "#cbb8dc" },

  { id: "mascara-volume", category: "mascara", name: "Big Lash Volumizing Mascara",      price: 37, art: "mascara", color: "#d46a86" },
  { id: "mascara-mini",   category: "mascara", name: "Big Lash Volumizing Mascara Mini", price: 20, art: "mascaraMini", color: "#d46a86" },
  { id: "mascara-curl",   category: "mascara", name: "Lift and Curl Mascara",            price: 20, art: "mascara", color: "#8a6bb0" },

  { id: "contour-suede",      category: "contour", name: "Contour Stick in Suede",       price: 49, art: "stick", color: "#7a5140" },
  { id: "contour-amber",      category: "contour", name: "Contour Stick in Deep Amber",  price: 49, art: "stick", color: "#8d5a3a" },
  { id: "contour-ebony",      category: "contour", name: "Contour Stick in Ebony",       price: 49, art: "stick", color: "#452a22" },
  { id: "contour-soft-amber", category: "contour", name: "Contour Stick in Soft Amber",  price: 49, art: "stick", color: "#ab7a58" },

  { id: "bronzer-latte",    category: "bronzer", name: "Cream Bronzer in Latte",    price: 54, art: "compact", color: "#b98662" },
  { id: "bronzer-mocha",    category: "bronzer", name: "Cream Bronzer in Mocha",    price: 54, art: "compact", color: "#6d422e" },
  { id: "bronzer-biscuit",  category: "bronzer", name: "Cream Bronzer in Biscuit",  price: 54, art: "compact", color: "#cd9c74" },
  { id: "bronzer-amber",    category: "bronzer", name: "Cream Bronzer in Amber",    price: 54, art: "compact", color: "#b9764a" },
  { id: "bronzer-chestnut", category: "bronzer", name: "Cream Bronzer in Chestnut", price: 54, art: "compact", color: "#87513a" },
  { id: "bronzer-honey",    category: "bronzer", name: "Cream Bronzer in Honey",    price: 54, art: "compact", color: "#c28a52" }
];
