import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  public apiUrl: string = environment.apiUrl + '/payment';

  constructor(private http: HttpClient) {}

  public getPaymentById(id: number): Observable<any> {
    return this.http.get(this.apiUrl + '/' + id);
  }

  public getAllPayments(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  public addPayment(payment: Payment): Observable<any> {
    return this.http.post(this.apiUrl, payment);
  }
}
