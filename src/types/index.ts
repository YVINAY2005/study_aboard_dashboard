export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  phone: string;
  company: {
    name: string;
    title: string;
  };
  image: string;
  age: number;
  username: string;
  address: {
    address: string;
    city: string;
    state: string;
  };
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: Meta;
  images: string[];
  thumbnail: string;
}

export interface AuthState {
  user: any | null;
  token: string | null;
  setAuth: (user: any, token: string) => void;
  logout: () => void;
}

export interface UsersState {
  users: User[];
  total: number;
  loading: boolean;
  fetchUsers: (limit: number, skip: number, search?: string) => Promise<void>;
}

export interface ProductsState {
  products: Product[];
  total: number;
  loading: boolean;
  categories: string[];
  fetchProducts: (limit: number, skip: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
}
