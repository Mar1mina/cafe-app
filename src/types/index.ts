export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  available: boolean;
  createdAt: Date;
}

export interface NewsPost {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: Date;
}

export interface DeliveryRequest {
  id: string;
  name: string;
  phone: string;
  location: string;
  details: string;
  status: "Pending" | "On the way" | "Delivered";
  createdAt: Date;
}

export type DeliveryStatus = "Pending" | "On the way" | "Delivered";
