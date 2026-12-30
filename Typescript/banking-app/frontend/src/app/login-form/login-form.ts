import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login-form.html',
  styleUrls: ['./login-form.css']
})
export class LoginFormComponent {

  loginForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

  }

  submitForm(): void {

    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;
    console.log(username, password);
    const success = this.authService.login(username, password);
    console.log(success);
    

    if (success) {

      this.errorMessage = '';
      alert('Login Successful');
      this.router.navigate(['/dashboard']);

    } else {

      this.errorMessage = 'Invalid username or password';

    }

  }

}