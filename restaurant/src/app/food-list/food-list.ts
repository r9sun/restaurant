import { Component, inject } from '@angular/core';
import { MatList, MatListItem} from '@angular/material/list';
import { ButtonModule} from 'primeng/button'
import { CarouselModule } from 'primeng/carousel';
import { StarRating } from '../star-rating/star-rating';
import { FoodService } from '../services/food-service';
import { Reviews } from '../services/reviews';
import { lastValueFrom } from 'rxjs';
import {RouterModule} from '@angular/router'
import { CartService } from '../services/cart-service';
import { ActivatedRoute,Router } from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';


@Component({
  selector: 'app-food-list',
  imports: [MatList, MatListItem, ButtonModule, CarouselModule, StarRating,RouterModule],
  templateUrl: './food-list.html',
  styleUrl: './food-list.css'
})
export class FoodList {

  foodService = inject(FoodService);
  reviewsService = inject(Reviews);
  router = inject(Router);
  snackbar = inject(MatSnackBar);

  foodOrDrink:any;

  typeList:any = [];


  foodlist: any = [];
  cart = inject(CartService);

  review_list: any = [];

    constructor(private route: ActivatedRoute) {
      this.router.routeReuseStrategy.shouldReuseRoute = function(){
        return false;
      }
   }

  async ngOnInit() {
    this.foodOrDrink = this.route.snapshot.paramMap.get('type');
    if (this.foodOrDrink == 'food'){
      this.typeList=this.foodService.getFoodTypes();
    } else if (this.foodOrDrink == 'drink'){
      this.typeList=this.foodService.getDrinkTypes();
    }
    const response: any = await lastValueFrom(this.foodService.getFoods());


    for (let i= 0; i < response.foodItems.length; i+=1) {
      let reviews = await lastValueFrom(this.reviewsService.getReviewById(response.foodItems[i].food_id));
      console.log(reviews);
      this.foodlist.push(response.foodItems[i]);
      if (response.foodItems[i].number_of_reviews >0){
      this.foodlist[i].review_score = Number(response.foodItems[i].review_score/response.foodItems[i].number_of_reviews).toFixed(2);
      }
      this.foodlist[i].review_list = reviews;
    }
    console.log(this.foodlist);
    
  }



  addToCart(item: any) {
    this.cart.addToCart(item);
    this.snackbar.open(item.food_name +'has been added to cart', 'Close', {duration: 5000});
  }

}
