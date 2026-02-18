import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

// adjust the import paths to your generated API
import { AuthService, LoginDto } from '../../../core/';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
})
export class LoginPageComponent {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  onLogin(form: NgForm) {
    if (!form.valid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const login: LoginDto = {
      username: this.email,
      password: this.password,
    };

    console.log('Login attempted:', login);

    this.authService.apiV1AuthLoginPost(login).subscribe({
      next: (response) => {
        this.loading = false;
        console.log('Login success:', response);
        this.router.navigate(['/personal']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Login failed:', error);
        this.errorMessage = 'Login failed. Please check your email or password.';
      },
    });
  }
}
