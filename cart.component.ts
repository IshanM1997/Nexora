import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cart',
  template: `
    <div class="page-wrap">
      <div class="cart-head">
        <div>
          <h1 class="page-title">Shopping Cart</h1>
          <p class="page-subtitle">Review and adjust your items</p>
        </div>
        <a routerLink="/store" class="back-link">← Continue shopping</a>
      </div>

      <ng-container *ngIf="(cartSvc.cart$ | async) as items">

        <div *ngIf="items.length === 0" class="empty-cart">
          <mat-icon>shopping_bag</mat-icon>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <a routerLink="/store" class="cta-btn">Browse products</a>
        </div>

        <div *ngIf="items.length > 0" class="cart-layout">

          <div class="cart-items">
            <div *ngFor="let item of items" class="cart-row">
              <img [src]="item.product.image" [alt]="item.product.name" class="thumb" />
              <div class="item-info">
                <p class="item-name">{{ item.product.name }}</p>
                <p class="item-price">{{ item.product.price | currency }} each</p>
              </div>
              <div class="qty-ctrl">
                <button mat-icon-button
                  (click)="cartSvc.updateQty(item.product.id, item.qty - 1)">
                  <mat-icon>remove</mat-icon>
                </button>
                <span class="qty">{{ item.qty }}</span>
                <button mat-icon-button
                  (click)="cartSvc.updateQty(item.product.id, item.qty + 1)">
                  <mat-icon>add</mat-icon>
                </button>
              </div>
              <span class="line-total">{{ item.product.price * item.qty | currency }}</span>
              <button mat-icon-button class="del-btn"
                (click)="cartSvc.removeFromCart(item.product.id)">
                <mat-icon>close</mat-icon>
              </button>
            </div>
          </div>

          <div class="cart-summary">
            <h3 class="summary-title">Order summary</h3>
            <div class="summary-row">
              <span>Subtotal</span>
              <strong>{{ cartSvc.total$ | async | currency }}</strong>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span class="free-label">Free</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row summary-total">
              <span>Total</span>
              <strong>{{ cartSvc.total$ | async | currency }}</strong>
            </div>
            <button class="checkout-btn" (click)="checkout()">
              Proceed to checkout
            </button>
            <button class="clear-btn" (click)="cartSvc.clearCart()">
              Clear cart
            </button>
          </div>

        </div>
      </ng-container>
    </div>
  `,
  styles: [`
    .cart-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .back-link {
      font-size: 0.875rem;
      color: var(--c-muted);
      text-decoration: none;
    }
    .back-link:hover { color: var(--c-text); }

    .empty-cart {
      text-align: center;
      padding: 80px 20px;
      color: var(--c-muted);
    }
    .empty-cart mat-icon {
      font-size: 56px;
      width: 56px;
      height: 56px;
      display: block;
      margin: 0 auto 16px;
    }
    .empty-cart h3 {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--c-text);
      margin: 0 0 8px;
    }
    .empty-cart p { margin: 0 0 24px; }

    .cta-btn {
      display: inline-block;
      background: var(--c-indigo);
      color: white;
      border-radius: 10px;
      padding: 9px 20px;
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 20px;
      align-items: start;
    }
    .cart-items {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 18px;
      overflow: hidden;
    }
    .cart-row {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--c-border);
    }
    .cart-row:last-child { border-bottom: none; }

    .thumb {
      width: 60px;
      height: 60px;
      border-radius: 10px;
      object-fit: cover;
      flex-shrink: 0;
    }
    .item-info { flex: 1; min-width: 0; }
    .item-name {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--c-text);
      margin: 0 0 3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .item-price {
      font-size: 0.8125rem;
      color: var(--c-muted);
      margin: 0;
    }
    .qty-ctrl { display: flex; align-items: center; gap: 4px; }
    .qty {
      min-width: 20px;
      text-align: center;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .line-total {
      font-weight: 600;
      min-width: 72px;
      text-align: right;
      font-size: 0.9375rem;
    }
    .del-btn { color: var(--c-muted) !important; }
    .del-btn:hover { color: #ef4444 !important; }

    .cart-summary {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 18px;
      padding: 20px;
      position: sticky;
      top: 80px;
    }
    .summary-title {
      font-size: 1rem;
      font-weight: 600;
      color: var(--c-text);
      margin: 0 0 16px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
      color: var(--c-muted);
      margin-bottom: 10px;
    }
    .summary-row strong { color: var(--c-text); font-weight: 600; }
    .free-label { color: #059669; font-weight: 600; }
    .summary-divider { height: 1px; background: var(--c-border); margin: 12px 0; }
    .summary-total { font-size: 1rem; }
    .summary-total strong { font-size: 1.125rem; }

    .checkout-btn {
      width: 100%;
      background: var(--c-indigo);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 10px;
      font-size: 0.9375rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 16px;
      font-family: 'Inter', sans-serif;
      transition: background 0.15s;
    }
    .checkout-btn:hover { background: #4338ca; }

    .clear-btn {
      width: 100%;
      background: transparent;
      color: var(--c-muted);
      border: 1px solid var(--c-border);
      border-radius: 10px;
      padding: 8px;
      font-size: 0.8125rem;
      cursor: pointer;
      margin-top: 8px;
      font-family: 'Inter', sans-serif;
      transition: all 0.15s;
    }
    .clear-btn:hover { border-color: var(--c-border-2); color: var(--c-text); }

    @media (max-width: 768px) {
      .cart-layout { grid-template-columns: 1fr; }
      .cart-summary { position: static; }
    }
  `]
})
export class CartComponent {
  constructor(
    public cartSvc: CartService,
    private auth:   AuthService,
    private router: Router
  ) {}
  checkout(): void { this.router.navigate(['/store/checkout']); }
}
