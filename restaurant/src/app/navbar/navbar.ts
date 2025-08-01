import { Component, inject } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { LoginService } from '../services/login-service';
import { CommonModule } from '@angular/common';
import {MatBadgeModule} from '@angular/material/badge';
import { signal } from '@angular/core';
import { CartService } from '../services/cart-service';


@Component({
  selector: 'app-navbar',
  imports: [RouterModule, RouterOutlet, MatIcon, CommonModule,MatBadgeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  router = inject(Router);
  loginService = inject(LoginService);
  cartService = inject(CartService);

  user_name:any;


  cartLength = signal(0);
  

  ngOnInit(){
    this.cartLength = this.cartService.getCartLength();
    this.user_name = localStorage.getItem('user_name');
  }

  logOut() {
    localStorage.removeItem('token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_name');
    localStorage.removeItem('role_level');
    this.user_name = '';
    this.router.navigate(['sign-in']);
  }

  isLoggedIn() {
    console.log(this.loginService.isAuthenticated());
    return this.loginService.isAuthenticated();
  }

}
