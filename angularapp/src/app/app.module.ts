import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddBookingComponent } from './add-booking/add-booking.component';
import { AddResortComponent } from './add-resort/add-resort.component';
import { AddReviewComponent } from './add-review/add-review.component';
//import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminViewBookingComponent } from './admin-view-booking/admin-view-booking.component';
import { AdminViewResortComponent } from './admin-view-resort/admin-view-resort.component';
import { AdminViewReviewComponent } from './admin-view-review/admin-view-review.component';
//import { AuthguardComponent } from './authguard/authguard.component';
import { CustomerViewBookingComponent } from './customer-view-booking/customer-view-booking.component';
import { CustomerViewResortComponent } from './customer-view-resort/customer-view-resort.component';
import { CustomerViewReviewComponent } from './customer-view-review/customer-view-review.component';
import { ErrorComponent } from './error/error.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';

import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminEditResortComponent } from './admin-edit-resort/admin-edit-resort.component';
import { PaymentComponent } from './payment/payment.component';
import { AdminnavbarComponent } from './adminnavbar/adminnavbar.component';
import { CustomernavbarComponent } from './customernavbar/customernavbar.component';
import { FooterComponent } from './footer/footer.component';
//import { CarouselComponent } from './carousel/carousel.component';
import { AuthInterceptor } from './services/auth.interceptor';
//import { CustomerDashboardComponent } from './customer-dashboard/customer-dashboard.component';


//https://8080-caedfeebafefcaddbabacfcbfebecfedabaadcb.premiumproject.examly.io/

@NgModule({
  declarations: [
    AppComponent,

    AddBookingComponent,
    AddResortComponent,
    AddReviewComponent,
    //AdminDashboardComponent,
    AdminViewBookingComponent,
    AdminViewResortComponent,
    AdminViewReviewComponent,
    //CustomerDashboardComponent,
    CustomerViewBookingComponent,
    CustomerViewResortComponent,
    CustomerViewReviewComponent,
    ErrorComponent,
    HomeComponent,
    LoginComponent,
    RegistrationComponent,
    AdminEditResortComponent,
    PaymentComponent,
    AdminnavbarComponent,
    CustomernavbarComponent,
    FooterComponent,
    //CarouselComponent,
    
  

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
