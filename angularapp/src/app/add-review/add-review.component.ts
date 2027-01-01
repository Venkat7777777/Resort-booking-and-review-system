import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../services/review.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Review } from '../models/review.model';
import { Resort } from '../models/resort.model';
import { ActivatedRoute } from '@angular/router';
import { ResortService } from '../services/resort.service';
 
 
 
@Component({
  selector: 'app-add-review',
  templateUrl: './add-review.component.html',
  styleUrls: ['./add-review.component.css']
})
export class AddReviewComponent implements OnInit {
 
  reviews : Review[]=[];
  resortId:number;
  resort:Resort;
 
  reviewForm:FormGroup;
  currentDate: Date=new Date();
 
  constructor(private service:ReviewService,private builder:FormBuilder,private activatedRoute:ActivatedRoute,private resortService:ResortService) {
    this.reviewForm = this.builder.group({
      username : this.builder.control("",Validators.required),
      resortName : this.builder.control({value: "", disabled: true}, Validators.required),
      comment : this.builder.control("",Validators.required),
      rating : this.builder.control("",[Validators.required,Validators.min(1),Validators.max(4)])
    })
   }
 
   public get username(){
    return this.reviewForm.get("username");
   }
 
   public get resortName(){
    return this.reviewForm.get("resortName");
   }
 
   public get comment(){
    return this.reviewForm.get("comment");
   }
 
   public get rating(){
    return this.reviewForm.get("rating");
   }
   public setDataFields(){
    this.reviewForm.get("resortName").setValue(this.resort.resortName);
   }
 
  ngOnInit(): void {
    this.getReviews();
    this.resortId = this.activatedRoute.snapshot.paramMap.get("resortId") as unknown as number;
    this.resortService.getResortById(this.resortId).subscribe(data =>{
      this.resort = data
      this.setDataFields();
    });
  }
  public getReviews(){
    this.service.getAllReviews().subscribe(data=>{});
  }
 
  public addReview() {
    
    if(this.reviewForm.valid){
      console.log("reviewForm");
      console.log(this.reviewForm.value);
      let review:Review = this.reviewForm.value;
      review.resort=this.resort;
      review.user={userId:Number(localStorage.getItem('userId'))};
      review.dateCreated=this.currentDate;
      console.log("check1")
      console.log(review);
      return this.service.addReview(review).subscribe(data=>{});
    }
  }
  // public setDataFields(){
  //   this.reviewForm.get("resortname").setValue(this.resort.resortName);
  //  }
 
 
}
