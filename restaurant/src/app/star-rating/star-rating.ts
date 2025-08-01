import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { Input } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [FontAwesomeModule],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss'
})
export class StarRating {
  @Input() rating: number = 0;
  @Input() readonly: boolean = false;
  @Output() ratingChange: EventEmitter<number> = new EventEmitter<number>();

  faStar = faStar;



  setRating(rating: number) {
    if (this.readonly) {
      return;
    }
    this.rating = rating;
    this.ratingChange.emit(rating);
  }
}
