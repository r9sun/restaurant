import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import { LoginService } from '../services/login-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css'
})
export class SignIn {
  router = inject(Router);
  signInForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(5) ]),
    password: new FormControl('', [Validators.required, Validators.minLength(6),Validators.maxLength(20)]) 
  })

  loginService = inject(LoginService);

  submitSignIn(){
    if(this.signInForm){
      this.loginService.userLogin(this.signInForm.value).subscribe(
      (result:any) => {
      if (result.token){

      localStorage.setItem('token', result.token);
      localStorage.setItem('user_id', result.user_id);
      localStorage.setItem('user_name', result.user_name);
      localStorage.setItem('role_level', result.role_level);
      this.router.navigate(['food-list/food']).then(() => {
        window.location.reload();
      })


    }
    

    },
    (error) => {
      alert("Invalid username or password");
    }
    );;
    }
  }
}
