import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  count$: Observable<number> = this.cart$.pipe(
    map(items => items.reduce((sum, i) => sum + i.qty, 0))
  );

  total$: Observable<number> = this.cart$.pipe(
    map(items => items.reduce((sum, i) => sum + i.product.price * i.qty, 0))
  );

  get snapshot(): CartItem[] { return this.cartSubject.value; }

  addToCart(product: Product): void {
    const current = this.cartSubject.value;
    const existing = current.find(i => i.product.id === product.id);
    if (existing) {
      this.cartSubject.next(current.map(i =>
        i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
      ));
    } else {
      this.cartSubject.next([...current, { product, qty: 1 }]);
    }
  }

  removeFromCart(productId: number): void {
    this.cartSubject.next(this.cartSubject.value.filter(i => i.product.id !== productId));
  }

  updateQty(productId: number, qty: number): void {
    if (qty < 1) { this.removeFromCart(productId); return; }
    this.cartSubject.next(
      this.cartSubject.value.map(i => i.product.id === productId ? { ...i, qty } : i)
    );
  }

  clearCart(): void { this.cartSubject.next([]); }
}
