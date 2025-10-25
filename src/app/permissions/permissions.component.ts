import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface PermissionSection {
  name: string;
  permissions: string[];
  selectedPermissions: string[];
  selectAll: boolean;
}
@Component({
  selector: 'app-permissions',
  imports: [CommonModule, FormsModule],
  templateUrl: './permissions.component.html',
  styleUrl: './permissions.component.css'
})
export class PermissionsComponent {
  constructor(private router: Router) {}
  roles: string[] = ['Admin', 'Manager', 'Employee'];
  selectedRole: string = '';

  permissionSections: PermissionSection[] = [
    {
      name: 'Additional',
      permissions: [
        'Additional.Hour.Create',
        'Additional.Hour.Delete',
        'Additional.Hour.Edit',
        'Additional.Hour.Manage'
      ],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Attendance',
      permissions: [
        'Attendance.Attendance',
        'Attendance.Create',
        'Attendance.Delete',
        'Attendance.Edit',
        'Attendance.InOut',
        'Attendance.Manage'
      ],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Company',
      permissions: ['Company.Manage'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Dashboard',
      permissions: ['Dashboard.Setting'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Employee',
      permissions: ['Employee.Dashboard.Manage'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Form',
      permissions: ['Form.Edit', 'Form.Index', 'Form.Manage'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Leave',
      permissions: ['Leave.Approved', 'Leave.Create', 'Leave.Manage'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'LeaveType',
      permissions: [
        'LeaveType.Create',
        'LeaveType.Edit',
        'LeaveType.Manage'
      ],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Master',
      permissions: ['Master.Setting'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'MonthAttendance',
      permissions: ['MonthAttendance.Manage'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Password',
      permissions: ['Password.Change'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Role',
      permissions: ['Role.Manage', 'Role.Permission'],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Salary',
      permissions: [
        'Salary.Create',
        'Salary.Delete',
        'Salary.Edit',
        'Salary.Manage'
      ],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'Support',
      permissions: [
        'Support.Ticket.Create',
        'Support.Ticket.Delete',
        'Support.Ticket.Edit',
        'Support.Ticket.Manage',
        'Support.Ticket.View'
      ],
      selectedPermissions: [],
      selectAll: false
    },
    {
      name: 'User',
      permissions: [
        'User.Create',
        'User.Delete',
        'User.Edit',
        'User.Manage',
        'User.Other.Docs.Uploads',
        'User.View'
      ],
      selectedPermissions: [],
      selectAll: false
    }
  ];

  toggleSelectAll(section: PermissionSection): void {
    if (section.selectAll) {
      section.selectedPermissions = [...section.permissions];
    } else {
      section.selectedPermissions = [];
    }
  }

  togglePermission(section: PermissionSection, permission: string): void {
    const index = section.selectedPermissions.indexOf(permission);
    if (index === -1) {
      section.selectedPermissions.push(permission);
    } else {
      section.selectedPermissions.splice(index, 1);
    }

    // Update selectAll checkbox dynamically
    section.selectAll =
      section.selectedPermissions.length === section.permissions.length;
  }

  onSubmit(): void {
    const selectedData = this.permissionSections
      .filter(sec => sec.selectedPermissions.length > 0)
      .map(sec => ({
        section: sec.name,
        permissions: sec.selectedPermissions
      }));

    console.log('Selected Role:', this.selectedRole);
    console.log('Selected Permissions:', selectedData);
    alert('Permissions saved successfully!');
  }
  goBack(): void {
    this.router.navigate(['auth/roles']); 
  }
}
