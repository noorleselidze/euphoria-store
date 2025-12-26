import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      title: 'Black Hoodie',
      price: 120,
      image: 'https://via.placeholder.com/200',
    },
    {
      id: 2,
      title: 'White T-Shirt',
      price: 60,
      image: 'https://via.placeholder.com/200',
    },
    {
      id: 3,
      title: 'Denim Jacket',
      price: 180,
      image: 'https://via.placeholder.com/200',
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
