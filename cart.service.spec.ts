import { TestBed } from '@angular/core/testing';
import { CartService, Product } from './cart.service';

const mockProduct: Product = {
  id: 1, name: 'Test Product', price: 29.99,
  category: 'Electronics', rating: 4.5,
  image: '', description: 'A test product'
};

const mockProduct2: Product = {
  id: 2, name: 'Another Product', price: 49.99,
  category: 'Books', rating: 4.0,
  image: '', description: 'Another test product'
};

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
    service.clearCart();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with an empty cart', () => {
    expect(service.snapshot.length).toBe(0);
  });

  it('should add a product to cart', () => {
    service.addToCart(mockProduct);
    expect(service.snapshot.length).toBe(1);
    expect(service.snapshot[0].product.id).toBe(1);
    expect(service.snapshot[0].qty).toBe(1);
  });

  it('should increment qty when adding same product twice', () => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct);
    expect(service.snapshot.length).toBe(1);
    expect(service.snapshot[0].qty).toBe(2);
  });

  it('should remove a product from cart', () => {
    service.addToCart(mockProduct);
    service.removeFromCart(1);
    expect(service.snapshot.length).toBe(0);
  });

  it('should update quantity', () => {
    service.addToCart(mockProduct);
    service.updateQty(1, 5);
    expect(service.snapshot[0].qty).toBe(5);
  });

  it('should remove item when qty updated to 0', () => {
    service.addToCart(mockProduct);
    service.updateQty(1, 0);
    expect(service.snapshot.length).toBe(0);
  });

  it('should emit correct total via total$', (done) => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct2);
    service.total$.subscribe(total => {
      expect(total).toBeCloseTo(79.98, 2);
      done();
    });
  });

  it('should clear all cart items', () => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct2);
    service.clearCart();
    expect(service.snapshot.length).toBe(0);
  });
});
