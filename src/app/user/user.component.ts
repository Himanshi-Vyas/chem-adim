import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface User {
    name: string;
    email: string;
    mobile: string;
    password: string;
    dob: string;
    role: string;
    designation: string;
    state: string;
    district: string;
    village: string;
    address: string;
    imageFiles?: string[];
    pdfFiles?: string[];
    active: boolean;
  }
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  showViewModal = false;
  showEditModal = false;
  selectedUser: User | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Load from localStorage (if exists)
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      this.users = JSON.parse(storedUsers);
    } else {
      // Default data (only first time)
      this.users = [
      ];
      localStorage.setItem('users', JSON.stringify(this.users));
    }
  }

  addUser() {
    this.router.navigate(['/add-user']);
  }

  openViewModal(user: User) {
    this.selectedUser = { ...user };
    this.showViewModal = true;
  }

  openEditModal(user: User) {
    this.selectedUser = { ...user };
    this.showEditModal = true;
  }

  closeModal() {
    this.showViewModal = false;
    this.showEditModal = false;
    this.selectedUser = null;
  }

  saveUser() {
    if (!this.selectedUser) return;

    const index = this.users.findIndex(u => u.email === this.selectedUser!.email);
    if (index !== -1) {
      this.users[index] = { ...this.selectedUser };
      localStorage.setItem('users', JSON.stringify(this.users)); // ✅ persist changes
    }
    this.closeModal();
  }
}
