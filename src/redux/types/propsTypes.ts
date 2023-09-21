export interface loginInfo {
  email: string;
  password: string;
  phone?: string;
  is_login?: boolean;
}

// export interface loginInfo1 {
//   phone: string;
//   is_login?: boolean;
// }


export interface otpInfo {
  id: string | number;
  contact_number: string;
  otp_number: string;
};

export interface setpasswordInfo {
  password: string;
  password1: string;
};
export interface couponItemprops {
  min_shopping_amount?:number;
  status?: string;
  amount?: number;
  coupon_id?: number;
}

export interface userInfo {
  full_name?: string;
  email: string;
  phone: string;
  password?: string;
  is_login?: boolean;
  password1?: string;
   
};

// export interface SingleProductProps {
//   review_count?: number;
//   id: number;
//   title: string;
//   slug: string;
//   sku: string;
//   warranty: string;
//   avg_rating: number;
//   full_description: string;
//   short_description: string;
//   status: string;
//   is_featured: boolean;
//   vendor: Vendor;
//   category: Category;
//   category_name?: string;
//   brand_name: string;
//   sub_category: SubCategory;
//   brand: Brand;
//   unit: Category;
//   price: number;
//   old_price: number;
//   purchase_price: number;
//   tax_in_percent: number;
//   discount_type: number;
//   discount_amount: number;
//   total_quantity: number;
//   total_shipping_cost: number;
//   shipping_time: number;
//   thumbnail: string;
//   youtube_link: number;
//   product_tags: ProductTag[];
//   product_reviews: ProductReview[];
//   product_media: ProductMedia[];
//   product_combinations: ProductCombination[];
// }
