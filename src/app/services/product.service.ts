import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {map, delay} from 'rxjs/operators';
import {Product} from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private data = new BehaviorSubject<Product[]>([
    { id: 1, name: 'Notebook', description: 'A ruled notebook', price: 6.5 },
    { id: 2, name: 'Pen', description: 'Blue ink', price: 1.2 }
  ]);

  private idCounter = 3;

  getProducts(): Observable<Product[]> {
    return this.data.asObservable();
  }

  getProduct(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(map(items => items.find(i => i.id === id)));
  }

  create(prod: Omit<Product, 'id'>): Observable<Product> {
    const p: Product = { ...prod, id: this.idCounter++ };
    const next = [...this.data.value, p];
    this.data.next(next);
    return of(p).pipe(delay(200));
  }

  update(id: number, changes: Partial<Product>): Observable<Product | undefined> {
    const items = this.data.value.map(it => (it.id === id ? { ...it, ...changes } : it));
    this.data.next(items);
    return of(items.find(i => i.id === id)).pipe(delay(200));
  }

  delete(id: number): Observable<boolean> {
    const items = this.data.value.filter(i => i.id !== id);
    this.data.next(items);
    return of(true).pipe(delay(150));
  }
}
