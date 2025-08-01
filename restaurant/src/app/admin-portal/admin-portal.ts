import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FoodService } from '../services/food-service';
import { lastValueFrom } from 'rxjs';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-admin-portal',
  imports: [MatPaginatorModule],
  templateUrl: './admin-portal.html',
  styleUrl: './admin-portal.css'
})
export class AdminPortal {
  foodService = inject(FoodService);

  router = inject(Router);

  foods: any = [];

  async ngOnInit() {
    const response: any = await lastValueFrom(this.foodService.getFoodsWithPagination({ pageSize: 10, pageNumber: 1 }));
    this.foods = response.foodItems.rows;
    const response2: any = await lastValueFrom(this.foodService.getTotalNumberOfFoods());
    console.log(response);
    this.totalNumberOfFoods = response2.count;


  }

  totalNumberOfFoods: number = 0;

  pageSize: number = 10;
  pageIndex: number = 1;
  pageSizeOptions: number[] = [5, 10, 25, 50, 100];
  pageEvent: PageEvent = new PageEvent;

  handlePageEvent = async (event: PageEvent) => {
    this.pageEvent = event;
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex + 1;
    const response: any = await lastValueFrom(this.foodService.getFoodsWithPagination({ pageSize: this.pageSize, pageNumber: this.pageIndex }));
    this.foods = response.foodItems.rows;
  }

  EditFood(id: any) {
    this.router.navigate(["edit-food", id]);
  }

  AddFood() {
    this.router.navigate(["add-food"]);
  }

}
