import {Component} from '@angular/core';
import {Observable} from 'rxjs';
import {Product} from '../../models/product';
import {ProductService} from '../../services/product.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  products$: Observable<Product[]>;

  constructor(private svc: ProductService, private router: Router) {
    this.products$ = this.svc.getProducts();
  }

  edit(id: number) { this.router.navigate(['/products', id, 'edit']); }

  remove(id: number) {
    if (confirm('Delete product?')) {
      this.svc.delete(id).subscribe();
    }
  }
}
