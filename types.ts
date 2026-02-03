export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Mexican' | 'Italian' | 'Fusion';
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export enum ViewState {
  HOME = 'HOME',
  MENU = 'MENU',
  REVIEWS = 'REVIEWS',
  CONTACT = 'CONTACT'
}