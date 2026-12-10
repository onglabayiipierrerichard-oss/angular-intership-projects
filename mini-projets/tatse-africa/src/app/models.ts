export interface Categorie {
  id: string;
  titre: string;
  sousTitre?: string;
}

export interface Plat {
  id: string;
  categorie: string;
  nom: string;
  description: string;
  prix: number;
  image: string;
  alt?: string;
}

export interface MenuData {
  categories: Categorie[];
  plats: Plat[];
}

export interface LignePanier {
  plat: Plat;
  quantite: number;
}
