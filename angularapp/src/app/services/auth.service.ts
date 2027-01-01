import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  registeredUsers: any[] = [];
  currentUser: any;

  public apiUrl = environment.apiUrl;

  constructor(private httpClient: HttpClient) {}

  public register(user: User): Observable<any> {
    console.log(user);
    return this.httpClient.post(this.apiUrl + '/register', user);
  }

  public login(username: string, password: string, callback: any) {
    const body = { username, password };
    console.log('Login service : ');
    console.log(body);

    this.httpClient
      .post(this.apiUrl + '/login', body)
      .subscribe(
        (data: any) => {
          localStorage.setItem('token', data.token);
          localStorage.setItem('userId', data.userId);
          localStorage.setItem('userRole', data.userRole);
          console.log('Login success');
          callback(true);
        },
        (err: any) => {
          console.log('Invalid credentials.....');
          callback(false);
        }
      );
  }

  public logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
  }

  public get isLoggedIn() {
    return localStorage.getItem('token') != null;
  }

  public getUserMessage() {
    this.httpClient.get(this.apiUrl + '/user').subscribe((data) => {
      console.log(data);
    });
  }

  public getAdminMessage() {
    this.httpClient
      .get(this.apiUrl + '/admin')
      .subscribe((data) => console.log(data));
  }

  public getWelcomeMessage() {
    this.httpClient
      .get(this.apiUrl + '/welcome')
      .subscribe((data) => console.log(data));
  }
}
