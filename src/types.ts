export type Category = 'resin' | 'crochet' | 'jewelry' | 'sketches' | 'giftcards';

export type StorePage = 'home' | 'resin' | 'crochet' | 'sketches';

export interface Product {
  id: string;
  title: string;
  category: Category;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  dimensions: string;
  materials: string[];
  careInstructions: string[];
  images: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  hasCustomization: boolean;
  customizationType?: 'floral_photo' | 'name_monogram' | 'portrait_sketch' | 'jewelry_embed' | 'wood_box' | 'digital_gift_card' | 'crochet_custom';
  customizationPrompt?: string;
  rating: number;
  reviewCount: number;
  stock: number;
}

export interface CustomOptions {
  photoUrl?: string;
  photoName?: string;
  engravingText?: string;
  foilType?: '24k_gold' | 'rose_gold' | 'silver' | 'none';
  flowerColorTheme?: string;
  yarnPalette?: string;
  notes?: string;
  giftCardAmount?: number;
  recipientName?: string;
  recipientEmail?: string;
  senderName?: string;
  deliveryDate?: string;
}

export interface CartItem {
  id: string;
  productId?: string;
  product: Product;
  quantity: number;
  customOptions?: CustomOptions;
  addedAt?: number;
}

export type CommissionStatus = 
  | 'Order Placed'
  | 'Materials Shipped by Client'
  | 'Materials Received'
  | 'In Production'
  | 'Curing & Polishing'
  | 'Quality Check'
  | 'Shipped'
  | 'Delivered';

export interface CustomCommission {
  id: string;
  orderNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceType: string;
  materialType: 'Wedding Flowers' | 'Pet Hair / Fur' | 'Cremation Keepsake' | 'Photo Portrait' | 'Special Memento';
  referencePhotoUrl?: string;
  specialInstructions: string;
  timelineWeeks: number;
  status: CommissionStatus;
  statusHistory: { status: CommissionStatus; date: string; notes?: string }[];
  trackingNumber?: string;
  estimatedDelivery: string;
  createdAt: string;
  amount: number;
  depositPaid: boolean;
}

export interface Review {
  id: string;
  productId?: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  quote: string;
  productName: string;
  verified: boolean;
  imageUrl?: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type OrderStatus =
  | 'Processing'
  | 'Casting'
  | 'Curing'
  | 'Shipped'
  | 'Delivered'
  | 'Materials Pending'
  | 'In Production';

export interface IssuedGiftCard {
  code: string;
  amount: number;
  remainingBalance: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message?: string;
  deliveryDate?: string;
  createdAt: string;
  orderNumber: string;
  status: 'Sent via Email' | 'Scheduled';
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: OrderStatus;
  statusHistory?: { status: OrderStatus; date: string; note?: string }[];
  shippingAddress: ShippingAddress;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  trackingNumber?: string;
  giftMessage?: string;
  premiumGiftWrapping?: boolean;
  giftWrappingFee?: number;
  orderNote?: string;
  issuedGiftCards?: IssuedGiftCard[];
}

export interface InstagramPost {
  id: string;
  type: 'image' | 'video';
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
}
