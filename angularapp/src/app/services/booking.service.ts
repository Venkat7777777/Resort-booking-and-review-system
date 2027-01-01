import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Booking } from '../models/booking.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  // add your own link
  public apiUrl: string = environment.apiUrl + '/booking';

  constructor(private http: HttpClient) {}

  public addBooking(booking: Booking): Observable<any> {
    return this.http.post(this.apiUrl, booking);
  }

  public getAllBookings(): Observable<any> {
    console.log('service');
    return this.http.get(this.apiUrl);
  }

  public getBookingsByUserId(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }

  public updateBooking(booking: Booking): Observable<any> {
    return this.http.put(this.apiUrl + '/' + booking.bookingId, booking);
  }

  public deleteBooking(bookingId: number): Observable<any> {
    return this.http.delete(this.apiUrl + '/' + bookingId);
  }

  public getBookingById(bookingId: number): Observable<any> {
    return this.http.get(this.apiUrl + '/' + bookingId);
  }
}
