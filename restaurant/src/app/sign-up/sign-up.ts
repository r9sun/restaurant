import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { LoginService } from '../services/login-service';
import { checkMatchValidator } from '../validator/validator';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {

  router = inject(Router)
  signUpForm = new FormGroup({

    username: new FormControl('', [Validators.required, Validators.minLength(5)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(12)]),
    confirmPassword: new FormControl('', [Validators.required])
  }, {
    validators: checkMatchValidator('password', 'confirmPassword')
  });


  signUpService = inject(LoginService);

  ngOnInit() {
    const password = document.getElementById('password') as HTMLInputElement | null;
    const confirmPassword = document.getElementById('confirmPassword') as HTMLInputElement | null;
    const showPasswordheckbox = document.getElementById('showPassword') as HTMLInputElement | null;
    if (password && confirmPassword && showPasswordheckbox) {
      showPasswordheckbox.addEventListener('change', () => {
        if (showPasswordheckbox.checked) {
          password.type = 'text';
          confirmPassword.type = 'text';
        } else {
          password.type = 'password';
          confirmPassword.type = 'password';
        }
      }
      );
    }
  }








  submitSignUp() {
    if (this.signUpForm) {
      this.signUpService.userSignUp(this.signUpForm.value).subscribe((data: any) => {
        if (data) {
          this.router.navigate(['sign-in']);
        }
      });
    }
  }
}
