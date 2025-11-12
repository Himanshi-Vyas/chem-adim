import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss']
})
export class AddUserComponent {
  user = {
    name: '',
    email: '',
    mobile: '',
    password: '',
    dob: '',
    role: '',
    designation: '',
    state: '',
    district: '',
    city: '',
    address: '',
    imageFiles: [] as string[],
    pdfFiles: [] as string[],
    active: true
  };

  constructor(private router: Router) {}

  onImageChange(event: any) {
    const files = event.target.files;
    this.user.imageFiles = Array.from(files).map((f: any) => f.name);
  }

  onPdfChange(event: any) {
    const files = event.target.files;
    this.user.pdfFiles = Array.from(files).map((f: any) => f.name);
  }

  addUser() {
    if (!this.user.name || !this.user.email || !this.user.role) {
      alert('⚠️ Please fill all required fields.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(this.user);
    localStorage.setItem('users', JSON.stringify(users));

    alert('✅ User created successfully!');
    this.router.navigate(['/user']);
  }

  goBack() {
    this.router.navigate(['/user']);
  }
}
