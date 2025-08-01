import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Reviews {

  constructor() { }
  http = inject(HttpClient)

  
  getReviewById(food_id: number){
    return this.http.get('http://localhost:3000/review/getReivewById/' + food_id);
  }

  addReview(data: {}){
    return this.http.post('http://localhost:3000/review/addReview', data);
    
  }

}
