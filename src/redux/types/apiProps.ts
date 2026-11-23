export interface SingleProductProps {
  id?: number | string;
  title?: string;
  slug?: string;
  is_new?: boolean;
  // Product enquiry form enabled (admin/vendor toggle).
  enquiry?: boolean;
  sku?: string;
  warranty?: string;
  avg_rating?: number;
  full_description?: string;
  short_description?: string;
  active_short_description?: boolean;
  availibility_upcoming_status?: boolean;
  seller?: Seller;
  unit?: Unit;
  total_quantity?: number;
  offer_discount_price?: number;
  offer_discount_price_type?: string;
  offer_discount_id?: number;
  thumbnail?: string;
  product_warranties?: any[];
  in_house_product?: boolean;
  availibility_pre_order_status?: boolean;

  // status: string;
  // is_featured: boolean;
  // category: Category;
  // category_name?: string;
  // brand_name: string;
  // sub_category: SubCategory;
  brand?: Brand;
  price?: number;
  old_price?: number;
  // purchase_price: number;
  // tax_in_percent: number;
  discount_type?: DiscountType;
  discount_amount?: number;
  discount_start_date?: string;
  discount_end_date?: string;
  quantity?: number;
  pre_payment_amount?: number;
  shipping_time?: number;
  bar_code?: string;
  refundable?: boolean;
  cash_on_delivery?: true;
  vat?: number;
  vat_type?: number | string;
  video_link?: string;
  product_condition?: string;
  product_tags?: ProductTag[];
  product_reviews?: ProductReview[];
  product_images?: ProductMedia[];
  product_specification?: ProductSpecification[];
}
export interface ProductReview {
  id: number;
  user: ProductReviewUser;
  rating_number: number;
  review_text: string;
  created_at: string;
  replies: any[];
  name: string;
}

export interface ProductReviewUser {
  id: number;
  email?: string;
  username?: string;
  avatar?: string;
  name: string;
}

export interface ProductMedia {
  id: number;
  file: string;
}

export interface DiscountType {
  id: number;
  title: string;
}
export interface ProductSpecification {
  id: number;
  title: number;
  title_name: string;
  specification_values: SpecificationValue[];
}

export interface SpecificationValue {
  id: number;
  key: string;
  value: string;
}

export interface FeaturedCategory {
  id: number;
  title: string;
  slug?: string;
  logo?: any;
  cover?: any;
  icon?: any;
}

export interface Seller {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: any;
  is_active: boolean;
}

export interface Category {
  id: number;
  title: string;
  slug?: string;
  subtitle: string;
  cover?: any;
  logo?: any;
}

export interface SubCategory {
  id: number;
  title: string;
  slug?: string;
}

export interface SubSubCategory {
  id: number;
  title: string;
  slug?: string;
}

export interface Brand {
  id: number;
  title: string;
  logo: string;
}

export interface Unit {
  id: number;
  title: string;
}

export interface DiscountType {
  id: number;
  title: string;
}

export interface ProductTag {
  id: number;
  title: string;
  tag: number;
}

export interface Seller2 {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: any;
  is_active: boolean;
}

export interface Category2 {
  id: number;
  title: string;
  slug?: string;
  subtitle: string;
  cover?: any;
  logo?: any;
}

export interface SubCategory2 {
  id: number;
  title: string;
  slug?: string;
}

export interface SubSubCategory2 {
  id: number;
  title: string;
  slug?: string;
}

export interface Brand2 {
  id: number;
  title: string;
  logo: string;
}

export interface Unit2 {
  id: number;
  title: string;
}

export interface DiscountType2 {
  id: number;
  title: string;
}

export interface ProductTag2 {
  id: number;
  title: string;
  tag: number;
}

export interface HomeProduct {
  is_new?: boolean;
  offer_discount_price?: number;
  offer_discount_price_type?: string;
  offer_discount_id?: number;
  vat?: number;
  in_house_product: JSX.Element;
  old_price: any;
  id: number;
  title: string;
  slug: string;
  sku: string;
  avg_rating?: any;
  full_description: string;
  short_description: string;
  status: string;
  is_featured: boolean;
  seller: Seller2;
  category: Category2;
  sub_category: SubCategory2;
  sub_sub_category: SubSubCategory2;
  availibility_upcoming_status: boolean;
  brand: Brand;
  unit: Unit2;
  price: number;
  discount_type: DiscountType2;
  discount_amount: number;
  total_quantity: number;
  shipping_time: number;
  thumbnail: string;
  product_tags: ProductTag2[];
  product_reviews: any[];
  product_combinations: any[];
}

export interface Seller3 {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: any;
  is_active: boolean;
}

export interface Category3 {
  id: number;
  title: string;
  slug?: string;
  icon?: any;
  banner?: any;
}

export interface SubCategory3 {
  id: number;
  title: string;
  slug?: string;
}

export interface SubSubCategory3 {
  id: number;
  title: string;
  slug?: string;
}

export interface Brand3 {
  id: number;
  title: string;
  logo: string;
}

export interface Unit3 {
  id: number;
  title: string;
}

export interface DiscountType3 {
  id: number;
  title: string;
}

export interface ProductTag3 {
  id: number;
  title: string;
  tag: number;
}

export interface BrandList {
  id: number;
  title: string;
  logo: string;
}

export interface HomeApiProps {
  slider_images: any[];
  featured_categories: FeaturedCategory[];
  featured_products: SingleProductProps[];
  popular_product: SingleProductProps[];
  gaming_product: SingleProductProps[];
  brand_list: BrandList[];
  single_row_data_serializer?: SingleRowDataSerializer[];
  offer_slider_images: any[];
}
export interface GamingApiProps {
  slider_images: any[];
  featured_categories: FeaturedCategory[];
  gaming_product: SingleProductProps[];
  brand_list: BrandList[];
  single_row_data_serializer?: SingleRowDataSerializer[];
  offer_slider_images: any[];
}
export interface GamingPagination {
count?:Number;
previous?:string;
next?:string;
result?:SingleProductProps[];
}

// {
//   "id": 1,
//   "description": "free",
//   "shipping_country": 1,
//   "shipping_state": 1,
//   "shipping_city": 1,
//   "delivery_days": 5,
//   "delivery_charge": 50,
//   "state_city_concate": "State 1 City 1"
// }

export interface ShippingChargeProps {
  id: number;
  description: string;
  shipping_country: number;
  shipping_state: number;
  shipping_city: number;
  delivery_days: number;
  delivery_charge: number;
  state_city_concate: string;
  cartList: string;
}

export interface BlogListProps {
  id: number;
  banner: string;
  created_by_email: string;
  created_by_name: string;
  title: string;
  slug: string;
  view_count: number;
  created_at: string;
  is_active: boolean;
}

export interface BlogSingleListProps {
  id: number;
  banner: string;
  created_by_email: string;
  created_by_name: string;
  title: string;
  slug: string;
  blog_reviews?: BlogReviews[];
  created_at: string;
  is_active: boolean;
}

export interface BlogReviews {
  id: number;
  user: BlogReviewUser;
  rating_number: number;
  reviewer_name: string;
  review_text: string;
  created_at: string;
  replies: any[];
}

export interface BlogReviewUser {
  id: number;
  email?: string;
  username?: string;
  avatar?: string;
}

export interface AllBrandlistProps {
  id: number;
  title: string;
  logo?: string;
  meta_title?: string;
  meta_description?: string;
  is_gaming?: boolean;
  rating_number?: number;
  created_at: string;
}

export interface OfferProps {
  id: number;
  title: string;
  product_category: number;
  product_category_title: string;
  offer_category: any;
  start_date: string;
  end_date: string;
  thumbnail: string;
  short_description: string;
  full_description: string;
  discount_price: number;
  discount_price_type: number;
  existing_offer_products: ExistingOfferProduct[];
}

export interface ExistingOfferProduct {
  id: number;
  product: number;
}

export interface SingleRowDataSerializer {
  id: number;
  phone: string;
  whats_app_number: string;
  email: string;
  bottom_banner: string;
  is_active: boolean;
}

export interface CategoriesProps {
  icon: any;
  id: number;
  title: string;
  slug?: string;
  sub_category: SubCategoryProps[];
  logo?: string;
  cover?: string;
}

export interface SubCategoryProps {
  id: number;
  title: string;
  slug?: string;
  icon?: string;
  sub_sub_category: SubSubCategoryProps[];
}

export interface SubSubCategoryProps {
  id: number;
  title: string;
  slug?: string;
}

// {
//   "id": 1,
//   "type_name": "Pay Online (PaytabV2)",
//   "note": "Pay Online (PaytabV2)"
// }

export interface PaymentMethodprops {
  id: number;
  type_name: string;
  note: string;
}

export interface ProductAttributeProps {
  id: number;
  attribute: number;
  attribute_title: string;
  attribute_values: AttributeValueProps[];
}

export interface AttributeValueProps {
  id: number;
  value: string;
}

export interface OrderProps {
  product_count: number;
  total_price: number;
  coupon?: number;
  coupon_status?: boolean;
  coupon_discount_amount?: number;
  tax_amount?: number;
  payment_type: number;
  shipping_cost: number;
  order_items: OrderItemProps[];
  delivery_address: number;
  comment: string;
}

export interface OrderItemProps {
  product: number;
  quantity: number;
  unit_price: number;
  product_warranty: number;
}

export interface BrandProps {
  id: number;
  title: string;
  logo: string;
}

export interface ComProProps {
  label: any;
  id: number;
  title: string;
  slug: string;
}

export interface ShippingAddressProps {
  id?: number;
  user?: number;
  name?: string;
  address?: string;
  phone?: string;
  zip_code?: string;
  country?: string;
  city?: string;
  state?: string;
  shipping_class?: number;
  shipping_cost?: number;
}

export interface CategoryProductProps {
  id?: number;
  title: string;
  thumbnail: string;
  price: number;
  old_price?: number;
  total_quantity: number;
  discount_amount?: number;
  discount_type?: DiscountType;
  slug?: string;
  catName?: string;
  short_description?: string;
}

export interface CategoryProductListProps {
  count: number;
  next: string;
  previous: string;
  results: CategoryProductProps[];
}

export interface OrderListResultsProps {
  id?: number;
  order_date: string;
  order_id: string;
  order_status: string;
  total_price: number;
  user: number;
}

export interface OrderListProps {
  count: number;
  next: string;
  previous: string;
  results: OrderListResultsProps[];
}

export interface AddressListResultsProps {
  id?: number;
  name?: string;
  address?: string;
  phone?: string;
}

export interface AddressListProps {
  count: number;
  next: string;
  previous: string;
  results: AddressListResultsProps[];
}
export interface ProfileProps {
  id?: number;
  username?: string;
  name?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  birth_date?: string;
}

export interface InformartionProps {
  title: "";
}
