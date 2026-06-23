import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MaterialModule } from '../../core/material.module';
import { AuthGuard } from '../../core/guards/auth.guard';
import { CatalogComponent }  from './components/catalog.component';
import { CartComponent }     from './components/cart.component';
import { CheckoutComponent } from './components/checkout.component';

const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
];

@NgModule({
  declarations: [CatalogComponent, CartComponent, CheckoutComponent],
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, MaterialModule,
    RouterModule.forChild(routes),
  ],
})
export class StoreModule {}
