import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  cartService = inject(CartService)
  router = inject(Router)
  cartItems:any[] = [];
  totalPrice = 0;
  
  constructor() {
    this.cartItems = this.cartService.getCart();
    for (let i = 0; i < this.cartItems.length; i++) {
      this.totalPrice += this.cartItems[i].food_price;
    }
  }

  removeFromCart(item: any) {
    this.cartService.removeFromCart(item);
    this.cartItems = this.cartService.getCart();
    this.totalPrice = 0;
    for (let i = 0; i < this.cartItems.length; i++) {
      this.totalPrice += this.cartItems[i].food_price;
    }
  }

  checkout() {
    this.cartItems = [];
    this.totalPrice = 0;
    this.cartService.emptyCart();
    this.router.navigate(['food-list/food']);
  }

}
