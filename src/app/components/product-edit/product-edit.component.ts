import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {Product} from '../../models/product';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.scss']
})
export class ProductEditComponent implements OnInit {
  product?: Product;
  loading = true;

  constructor(private route: ActivatedRoute, private svc: ProductService, private router: Router) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.svc.getProduct(id).subscribe(p => { this.product = p; this.loading = false; });
  }

  handleSave = (payload: Omit<Product, 'id'>) => {
    if (!this.product) return;
    this.svc.update(this.product.id, payload).subscribe(() => this.router.navigate(['/products']));
  }
}
