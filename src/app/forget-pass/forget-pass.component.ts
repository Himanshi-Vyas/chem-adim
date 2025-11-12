import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forget-pass',
  imports: [CommonModule, FormsModule],
  templateUrl: './forget-pass.component.html',
  styleUrl: './forget-pass.component.scss'
})
export class ForgetPassComponent {
  email: string = '';
  isLoading: boolean = false;
  message: string = '';

  onSubmit() {
    if (!this.email) {
      this.message = 'Please enter your registered email address.';
      return;
    }

    this.isLoading = true;
    this.message = '';

    // Simulating backend API call
    setTimeout(() => {
      this.isLoading = false;
      this.message = `A password reset link has been sent to ${this.email}. Please check your inbox.`;
      this.email = '';
    }, 1500);
  }
}