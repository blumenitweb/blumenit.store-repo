import Product from "./product.model";

export interface MainCarouselItem {
id: string|number;
image: string;
bold_text:string;
small_text:string;
is_active:boolean;
}

export interface CategoryBasedProducts {
  products: Product[];
  category: { title: string; children: string[] };
}
