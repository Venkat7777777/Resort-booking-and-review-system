import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    const allowedRole = route.data && route.data.role;
    if (!token) {
      this.router.navigate(['/api/login']);
      return false;
    }
    if (allowedRole && role !== allowedRole) {
      this.router.navigate(['/api/home']);
      return false;
    }
    return true;
  }
}