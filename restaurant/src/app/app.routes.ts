import { Routes } from '@angular/router';
import { PageNotFound } from './page-not-found/page-not-found';
import { FoodList } from './food-list/food-list';
import { SignIn } from './sign-in/sign-in';
import { SignUp } from './sign-up/sign-up';
import { ReviewForm } from './review-form/review-form';
import { AdminPortal } from './admin-portal/admin-portal';
import { AddFood } from './add-food/add-food';
import { EditFood } from './edit-food/edit-food';
import { Cart } from './cart/cart';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';
import { NoAuthAccess } from './no-auth-access/no-auth-access';

export const routes: Routes = [
    {
        path: 'no-auth-access',
        component: NoAuthAccess
    },
    {
        path: 'cart',
        component: Cart,
        canActivate: [AuthGuard]
    },
    {
        path: 'edit-food/:id',
        component: EditFood
    },
    {
        path: 'add-food',
        component: AddFood,
        canActivate: [AuthGuard]
    },
    {
        path: 'admin-portal',
        component: AdminPortal,
        canActivate: [AuthGuard, AdminGuard]
    },
    {
        path: 'review-form/:id',
        component: ReviewForm,
        canActivate: [AuthGuard]
    },
    {
        path: 'sign-in',
        component: SignIn
    },
    {
        path: 'sign-up',
        component: SignUp
    },
    {
        path: 'food-list/:type',
        component: FoodList
    },
    {
        path: '',
        redirectTo: 'food-list/food',
        pathMatch: 'full'
    },
    {
        path: '**',
        component: PageNotFound
    }
];
