import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Product} from '../../models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  @Input() product?: Product;
  @Output() submit = new EventEmitter<Omit<Product, 'id'>>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: [this.product?.name || '', [Validators.required, Validators.minLength(2)]],
      description: [this.product?.description || ''],
      price: [this.product?.price || 0, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.submit.emit(this.form.value);
    this.form.reset({
      name: '',
      description: '',
      price: 0
    });
  }
}
