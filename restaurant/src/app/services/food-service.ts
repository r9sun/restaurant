import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() { }

  http = inject(HttpClient);

  foodTypeList =['Burger', 'Pizza', 'Pasta', 'Salad'];
  drinkTypeList =['Soda', 'Juice', 'Water'];

  getFoods() {
    return this.http.get('http://localhost:3000/foodItem/getAllFoodItems');
  }
  getFoodsWithPagination(input:{pageSize:number, pageNumber:number}) {
    return this.http.get('http://localhost:3000/foodItem/getAllFoodItemsWithPage/'+ input.pageSize + '/' + input.pageNumber);
  }

  getTotalNumberOfFoods() {
    return this.http.get('http://localhost:3000/foodItem/getTotalNumberOfFoodItems');
  }

  getFoodById(food_id: number) {
    return this.http.get('http://localhost:3000/foodItem/getFoodItemById/' + food_id);
  } 

  addFood(data: {}) {
    return this.http.post('http://localhost:3000/foodItem/addFoodItem', data);
  }

  updateFood(id:number, data: {}) {
    return this.http.put('http://localhost:3000/foodItem/updateFoodItem/' + id, data);
  }

  getFoodTypes() {
    return this.foodTypeList;
  }

  getDrinkTypes() {
    return this.drinkTypeList;
  }

}
