import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot,CanActivate } from '@angular/router';
import { LoginService } from '../services/login-service';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
    loginService = inject(LoginService);
    router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.loginService.isAdmin()) { 
      return true;
    } else {
      this.router.navigate(['/no-auth-access']); 
      return false;
    }
  }
}