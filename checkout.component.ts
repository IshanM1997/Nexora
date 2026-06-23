import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  addressForm!: FormGroup;
  paymentForm!: FormGroup;
  isSubmitting = false;
  orderPlaced  = false;
  total$ = this.cartSvc.total$;

  constructor(
    private fb:      FormBuilder,
    private cartSvc: CartService,
    private snack:   MatSnackBar,
    private router:  Router
  ) {}

  ngOnInit(): void {
    this.addressForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName:  ['', [Validators.required, Validators.minLength(2)]],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
      address:   ['', [Validators.required, Validators.minLength(5)]],
      city:      ['', Validators.required],
      postcode:  ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s]{3,10}$/)]],
      country:   ['', Validators.required],
    });

    this.paymentForm = this.fb.group({
      cardName:   ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      expiry:     ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv:        ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
    });
  }

  getError(form: FormGroup, field: string): string {
    const c = form.get(field);
    if (!c?.touched || !c.errors) return '';
    if (c.errors['required'])   return 'This field is required.';
    if (c.errors['email'])      return 'Enter a valid email.';
    if (c.errors['minlength'])  return `Min ${c.errors['minlength'].requiredLength} chars.`;
    if (c.errors['pattern'])    return 'Invalid format.';
    return 'Invalid value.';
  }

  placeOrder(): void {
    if (this.addressForm.invalid || this.paymentForm.invalid) {
      this.addressForm.markAllAsTouched();
      this.paymentForm.markAllAsTouched();
      this.snack.open('Please fix form errors before placing order.', 'OK', { duration: 3000 });
      return;
    }
    this.isSubmitting = true;
    setTimeout(() => {
      this.cartSvc.clearCart();
      this.isSubmitting = false;
      this.orderPlaced  = true;
    }, 1500);
  }
}
