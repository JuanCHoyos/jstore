export interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
  description?: string;
  urlImage?: string;
}

export interface Category {
  name: string;
  color: string;
}

export type CreateProductInput = Omit<Product, '_id'>;
export type UpdateProductInput = Partial<Product> & { _id: Product['_id'] };
