export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa: string;
}

export type State = {
  products: Product[];
  nextId: number;
};

export type Action =
  | { type: 'ADD'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: number }
  | { type: 'SET'; payload: Product[] };

// Assignment Types

// Weather App Types
export interface WeatherData {
  temp_C: string;
  weatherDesc: Array<{ value: string }>;
}

export interface WeatherResponse {
  current_condition: WeatherData[];
}

// Student App Types
export interface Student {
  id: number;
  name: string;
  email: string;
  phone?: string;
  website?: string;
}

// News App Types
export interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  published_at: string;
}

export interface NewsResponse {
  results: Article[];
}
