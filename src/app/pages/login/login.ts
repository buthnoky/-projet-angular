import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private router: Router) {}
  login() {
    console.log( this.email);
    console.log( this.password);
    // Perform login logic here (e.g., authentication)
    // After successful login, navigate to the home page
    this.router.navigate(['/dashboard']);
  }
}
