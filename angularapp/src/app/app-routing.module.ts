import {  NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddBookingComponent } from './add-booking/add-booking.component';
import { CustomerViewResortComponent } from './customer-view-resort/customer-view-resort.component';
import { CustomerViewBookingComponent } from './customer-view-booking/customer-view-booking.component';
import { AdminViewResortComponent } from './admin-view-resort/admin-view-resort.component';
import { AdminEditResortComponent } from './admin-edit-resort/admin-edit-resort.component';
import { CustomerViewReviewComponent } from './customer-view-review/customer-view-review.component';
import { AdminViewReviewComponent } from './admin-view-review/admin-view-review.component';
import { AddReviewComponent } from './add-review/add-review.component';
import { AddResortComponent } from './add-resort/add-resort.component';
import { AdminViewBookingComponent } from './admin-view-booking/admin-view-booking.component';
import { PaymentComponent } from './payment/payment.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { AuthGuard } from './authguard/authguard.component';


const routes: Routes = [
  {path:'',pathMatch:'full',redirectTo:'api/home'},
  {path:'api/home',component:HomeComponent},
  {path:'api/customer', component: CustomerViewResortComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/booking/:resortId',component:AddBookingComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/customer/booking',component:CustomerViewBookingComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/admin',component:AdminViewResortComponent, canActivate:[AuthGuard], data:{role:'ADMIN'}},
  {path:'api/resort/:resortId',component:AdminEditResortComponent, canActivate:[AuthGuard], data:{role:'ADMIN'}},
  {path:'api/customer/review/:resortId',component:CustomerViewReviewComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/admin/review/:resortId',component:AdminViewReviewComponent, canActivate:[AuthGuard], data:{role:'ADMIN'}},
  {path:'api/add/review/:resortId',component:AddReviewComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/admin/addResort',component:AddResortComponent, canActivate:[AuthGuard], data:{role:'ADMIN'}},
  {path:'api/admin/booking', component:AdminViewBookingComponent, canActivate:[AuthGuard], data:{role:'ADMIN'}},
  {path:'api/payment',component:PaymentComponent, canActivate:[AuthGuard], data:{role:'CUSTOMER'}},
  {path:'api/login',component:LoginComponent},
  {path:'api/register',component:RegistrationComponent},
  {path:'**',redirectTo:'api/home'}

  // {path:'api/payment/:bookingId',component:PaymentComponent}
  //{path:'',pathMatch:'full',redirectTo:'api/customer/resort'},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
