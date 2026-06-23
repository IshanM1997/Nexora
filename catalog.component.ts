import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CartService, Product } from '../services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-catalog',
  template: `
    <div class="page-wrap">
      <div class="cat-head">
        <div>
          <h1 class="page-title">Product Catalog</h1>
          <p class="page-subtitle">Browse our curated selection of workspace essentials</p>
        </div>
        <a routerLink="/store/cart" mat-stroked-button>
          <mat-icon>shopping_bag</mat-icon> View cart
        </a>
      </div>

      <div class="filter-row">
        <button
          class="filter-btn"
          [class.filter-btn-active]="selectedCategory === ''"
          (click)="setCategory('')">All</button>
        <button
          *ngFor="let cat of categories"
          class="filter-btn"
          [class.filter-btn-active]="selectedCategory === cat"
          (click)="setCategory(cat)">{{ cat }}</button>
      </div>

      <div class="product-grid">
        <div *ngFor="let p of filtered" class="product-card">
          <div class="product-img-wrap">
            <img [src]="p.image" [alt]="p.name" class="product-img" />
            <span class="product-cat-badge">{{ p.category }}</span>
          </div>
          <div class="product-body">
            <h3 class="product-name">{{ p.name }}</h3>
            <p class="product-desc">{{ p.description }}</p>
            <div class="product-footer">
              <div class="stars">
                <mat-icon *ngFor="let s of stars(p.rating)" class="star">{{ s }}</mat-icon>
                <span class="rating-num">{{ p.rating }}</span>
              </div>
              <div class="price-row">
                <span class="price">{{ p.price | currency }}</span>
                <button mat-icon-button class="add-btn"
                  (click)="addToCart(p)"
                  matTooltip="Add to cart">
                  <mat-icon>add</mat-icon>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cat-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .filter-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }
    .filter-btn {
      padding: 5px 14px;
      border-radius: 99px;
      border: 1px solid var(--c-border);
      background: var(--c-surface);
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--c-muted);
      cursor: pointer;
      transition: all 0.15s;
      font-family: 'Inter', sans-serif;
    }
    .filter-btn:hover {
      border-color: var(--c-border-2);
      color: var(--c-text);
    }
    .filter-btn-active {
      background: var(--c-indigo);
      color: white;
      border-color: var(--c-indigo);
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 18px;
    }
    .product-card {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 18px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s;
      display: flex;
      flex-direction: column;
    }
    .product-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      border-color: rgba(79,70,229,0.25);
    }
    .product-img-wrap { position: relative; }
    .product-img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      display: block;
    }
    .product-cat-badge {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(0,0,0,0.55);
      color: white;
      border-radius: 99px;
      padding: 2px 10px;
      font-size: 0.6875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      backdrop-filter: blur(4px);
    }
    .product-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .product-name {
      font-size: 0.9375rem;
      font-weight: 600;
      color: var(--c-text);
      margin: 0 0 6px;
      letter-spacing: -0.01em;
    }
    .product-desc {
      font-size: 0.8125rem;
      color: var(--c-muted);
      line-height: 1.5;
      flex: 1;
      margin: 0 0 14px;
    }
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }
    .stars {
      display: flex;
      align-items: center;
      gap: 1px;
    }
    .star {
      font-size: 14px;
      color: #f59e0b;
      width: 14px;
      height: 14px;
    }
    .rating-num {
      font-size: 0.75rem;
      color: var(--c-muted);
      margin-left: 4px;
    }
    .price-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .price {
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--c-indigo);
    }
    .add-btn {
      background: var(--c-indigo-soft) !important;
      color: var(--c-indigo) !important;
      width: 32px !important;
      height: 32px !important;
      line-height: 32px !important;
    }
  `]
})
export class CatalogComponent implements OnInit {
  products:         Product[] = [];
  filtered:         Product[] = [];
  categories:       string[]  = [];
  selectedCategory             = '';

  constructor(
    private productSvc: ProductService,
    private cartSvc:    CartService,
    private snack:      MatSnackBar
  ) {}

  ngOnInit(): void {
    this.productSvc.getAll().subscribe(p => {
      this.products   = p;
      this.filtered   = p;
      this.categories = this.productSvc.getCategories();
    });
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
    this.filterProducts();
  }

  filterProducts(): void {
    this.filtered = this.selectedCategory
      ? this.products.filter(p => p.category === this.selectedCategory)
      : this.products;
  }

  addToCart(p: Product): void {
    this.cartSvc.addToCart(p);
    this.snack.open(`${p.name} added to cart`, 'View Cart', { duration: 2500 });
  }

  stars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'star' : i < rating ? 'star_half' : 'star_border'
    );
  }
}
