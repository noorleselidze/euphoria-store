import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService, Product } from '../../../core/services/product.service';
import { HeaderComponent } from '../../../shared/components/header/header.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {
    this.products = this.productService.getProducts();
  }

  openProduct(id: number) {
    this.router.navigate(['/products', id]);
  }
}
