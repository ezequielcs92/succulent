export type Category = "mezcal" | "tequila" | "other";

export interface Product {
  name: string;
  category: Category;
  /** Photo under /public/images/products */
  image: string;
  /** Brand page, once it is published from the panel */
  href?: string | null;
}

export const categories: { id: Category; label: string; exploreLabel: string }[] = [
  { id: "mezcal", label: "Mezcal", exploreLabel: "Explore Mezcal" },
  { id: "tequila", label: "Tequila", exploreLabel: "Explore Tequila" },
  { id: "other", label: "Other Spirits", exploreLabel: "Explore Other Spirits" },
];

const img = (slug: string) => `/images/products/${slug}.webp`;

export const products: Product[] = [
  { name: "Mal Bien", category: "mezcal", image: img("mal-bien") },
  { name: "Calenda", category: "mezcal", image: img("calenda") },
  { name: "Bozal", category: "mezcal", image: img("bozal") },
  { name: "Cinco Sentidos", category: "mezcal", image: img("cinco-sentidos") },
  { name: "Burrito Fiestero", category: "mezcal", image: img("burrito-fiestero") },
  { name: "Rezpiral", category: "mezcal", image: img("rezpiral") },
  { name: "Vinatero", category: "mezcal", image: img("vinatero") },
  { name: "Ultramundo", category: "mezcal", image: img("ultramundo") },
  { name: "El Mero Mero", category: "mezcal", image: img("el-mero-mero") },
  { name: "Viviente", category: "mezcal", image: img("viviente") },

  { name: "Tierra Noble Banco & Casamata", category: "tequila", image: img("tierra-noble") },
  { name: "Cascahuín Blanco Tahona", category: "tequila", image: img("cascahuin") },
  { name: "Don Fulano Reposado", category: "tequila", image: img("don-fulano") },
  { name: "Pasote Blanco", category: "tequila", image: img("pasote") },
  { name: "Ojo de Agua", category: "tequila", image: img("ojo-de-agua") },

  { name: "Xila “The Mexican Aperitif”", category: "other", image: img("xila") },
  { name: "Alambique Serrano Oaxacan Rum", category: "other", image: img("alambique-serrano") },
  { name: "Condesa Gin", category: "other", image: img("condesa-gin") },
  { name: "Sr Sotol", category: "other", image: img("sr-sotol") },
  { name: "Aguamiel Bacanora", category: "other", image: img("aguamiel-bacanora") },
];
