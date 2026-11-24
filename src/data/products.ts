export type Category = "mezcal" | "tequila" | "other";

export interface Product {
  name: string;
  category: Category;
  /** Optional photo (path under /public). Falls back to a placeholder bottle. */
  image?: string;
}

export const categories: { id: Category; label: string; exploreLabel: string }[] = [
  { id: "mezcal", label: "Mezcal", exploreLabel: "Explore Mezcal" },
  { id: "tequila", label: "Tequila", exploreLabel: "Explore Tequila" },
  { id: "other", label: "Other Spirits", exploreLabel: "Explore Other Spirits" },
];

export const products: Product[] = [
  { name: "Mal Bien", category: "mezcal" },
  { name: "Calenda", category: "mezcal" },
  { name: "Bozal", category: "mezcal" },
  { name: "Cinco Sentidos", category: "mezcal" },
  { name: "Burrito Fiestero", category: "mezcal" },
  { name: "Rezpiral", category: "mezcal" },
  { name: "Vinatero", category: "mezcal" },
  { name: "Ultramundo", category: "mezcal" },
  { name: "El Mero Mero", category: "mezcal" },
  { name: "Viviente", category: "mezcal" },

  { name: "Tierra Noble Banco & Casamata", category: "tequila" },
  { name: "Cascahuín Blanco Tahona", category: "tequila" },
  { name: "Don Fulano Reposado", category: "tequila" },
  { name: "Pasote Blanco", category: "tequila" },
  { name: "Ojo de Agua", category: "tequila" },

  { name: "Xila “The Mexican Aperitif”", category: "other" },
  { name: "Alambique Serrano Oaxacan Rum", category: "other" },
  { name: "Condesa Gin", category: "other" },
  { name: "Sr Sotol", category: "other" },
  { name: "Aguamiel Bacanora", category: "other" },
];
