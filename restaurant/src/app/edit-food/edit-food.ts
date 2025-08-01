import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FoodService } from '../services/food-service';
import { ActivatedRoute,Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-food',
  imports: [FormsModule,CommonModule],
  templateUrl: './edit-food.html',
  styleUrl: './edit-food.css'
})
export class EditFood {
  foodService = inject(FoodService);

  id: any;
    typeList:any ;

  router = inject(Router);

  files!: any[];

  item = {
    food_type: '',
    food_name: '',
    food_price: 0,
    food_description: '',
    img_url: ''
  }

  constructor(private route: ActivatedRoute) {

    this.typeList = this.foodService.getFoodTypes().concat(this.foodService.getDrinkTypes());
    console.log(this.typeList);

   }

  

  async ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    const response: any = await lastValueFrom(this.foodService.getFoodById(this.id)); 

    this.item.food_type = response.foodItem.food_type;
    this.item.food_name = response.foodItem.food_name;
    this.item.food_price = response.foodItem.food_price;
    this.item.food_description = response.foodItem.food_description;
    this.item.img_url = response.foodItem.img_url;
  }

  submitEditFood() {
    this.foodService.updateFood(this.id, this.item).subscribe((data) => {this.router.navigate(['admin-portal']); });

  }

}
