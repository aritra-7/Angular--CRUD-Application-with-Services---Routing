import {Component, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {Product} from '../../models/product';
import {ProductFormComponent} from '../product-form/product-form.component';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.scss']
})
export class ProductCreateComponent {
  saving = false;
  @ViewChild(ProductFormComponent) form?: ProductFormComponent;

  constructor(private svc: ProductService, private router: Router) {}

  handleCreate = (payload: Omit<Product, 'id'>) => {
    if (this.saving) return;
    this.saving = true;
    this.svc.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/products']);
      },
      error: () => {
        this.saving = false;
      }
    });
  }
}
