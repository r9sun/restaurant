import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor() { }

  router = inject(Router);

  http = inject(HttpClient);
  jwtHelper = inject(JwtHelperService);

  userLogin(data: {}) {
    return this.http.post('http://localhost:3000/users/sign-in/', data);
  }

  userSignUp(data: {}) {
    return this.http.post('http://localhost:3000/users/sign-up/', data);
  }

  isAuthenticated() {
    const token = localStorage.getItem('token');

    const isExpired = !this.jwtHelper.isTokenExpired(token);

    return isExpired;
  }

    isAdmin() {

    const role_level = localStorage.getItem('role_level');
    console.log("role_level: " + role_level);


    return Number(role_level) == 0;
  }

  
}
