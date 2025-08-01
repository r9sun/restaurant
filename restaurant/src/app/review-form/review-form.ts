import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StarRating } from '../star-rating/star-rating';
import { Reviews } from '../services/reviews';
import { Input } from '@angular/core';
@Component({
  selector: 'app-review-form',
  imports: [ReactiveFormsModule,StarRating],
  templateUrl: './review-form.html',
  styleUrl: './review-form.css'
})
export class ReviewForm {

  route = inject(ActivatedRoute);
  router = inject(Router);

  food_id = 0;


  reviewService = inject(Reviews);

  reviewForm = new FormGroup({
    
    review_score: new FormControl('',[Validators.min(1),Validators.max(5)]),
    review_text: new FormControl('', [Validators.maxLength(300)]),

  })

  constructor() {
    this.food_id = this.route.snapshot.params['id'];

    
  }

  submitReview() {
    const newReview = {user_id: localStorage.getItem('user_id'), user_name: localStorage.getItem('user_name'), food_id: this.route.snapshot.params['id'], review_score: this.reviewForm.value.review_score, review_text: this.reviewForm.value.review_text};
    this.reviewService.addReview(newReview).subscribe((result: any) => {
      this.router.navigate(["/food-list/food"]);
    })
    
    
  }

  setRating(event: any) {
    this.reviewForm.get('review_score')?.setValue(event);
    console.log(this.reviewForm.value);
  }
}
