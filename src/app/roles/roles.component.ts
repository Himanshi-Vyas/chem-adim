// roles.component.ts
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as feather from 'feather-icons';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

interface Role {
  id: number;
  name: string;
}

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
  imports: [CommonModule, RouterModule]
})
export class RolesComponent implements OnInit, AfterViewInit {

  roles: Role[] = [];

  ngOnInit(): void {
    // Example roles data
    this.roles = [
      { id: 1, name: 'Admin' },
      { id: 2, name: 'Staff/Employee' },
      { id: 3, name: 'Company' },
      { id: 4, name: 'User' }
    ];
  }

  ngAfterViewInit(): void {
    feather.replace(); // Render Feather icons after view init
  }

  onAction(role: Role): void {
    // You can navigate using router or show alert
    alert(`Settings clicked for: ${role.name}`);
    // Example: this.router.navigate(['/employee-permissions']);
  }
}
