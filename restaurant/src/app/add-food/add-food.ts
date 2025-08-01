import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FoodService } from '../services/food-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-food',
  imports: [FormsModule,CommonModule],
  templateUrl: './add-food.html',
  styleUrl: './add-food.css'
})
export class AddFood {

  foodService = inject(FoodService);

  router = inject(Router);

  typeList:any ;


  item = {
    food_type: '',
    food_name: '',
    food_price: 0,
    food_description: '',
    img_url: ''
  }

  constructor() {
    this.typeList = this.foodService.getFoodTypes().concat(this.foodService.getDrinkTypes());
    console.log(this.typeList);
  }

  submitAddFood() {
    this.foodService.addFood(this.item).subscribe((data) => {this.router.navigate(['admin-portal'])});

  }

}
