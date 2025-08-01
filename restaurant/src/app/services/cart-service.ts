import { Injectable} from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart: any[] = [];
  
  cartLength = signal(0);
  constructor() { }

  addToCart(item: any) {
    this.cart.push(item);
    this.cartLength.set(this.cart.length);
  }

  getCart() {
    return this.cart;
  } 

  getCartLength() {
    return this.cartLength;
  }

  removeFromCart(item: any) {
    this.cart.splice(this.cart.indexOf(item), 1);
    this.cartLength.set(this.cart.length);
  }

  emptyCart() {
    this.cart = [];
    this.cartLength.set(this.cart.length);
  }
}
