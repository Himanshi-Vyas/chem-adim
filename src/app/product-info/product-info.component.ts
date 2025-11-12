import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  isEdit?: boolean;
}

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-info.component.html',
  styleUrls: ['./product-info.component.scss']
})
export class ProductInfoComponent {
  constructor(
    private router: Router,
    private location: Location // ✅ Import Angular Location service
  ) {}

  products: Product[] = [
    { id: 1, name: 'Amoxil', category: 'Antibiotic', price: 120 },
    { id: 2, name: 'Paracetamol', category: 'Pain Relief', price: 80 },
    { id: 3, name: 'Azithromycin', category: 'Antibacterial', price: 150 },
  ];

  nextId = 4;

  addProduct() {
    this.products.push({ id: this.nextId++, name: '', category: '', price: 0, isEdit: true });
  }

  editProduct(p: Product) {
    p.isEdit = true;
  }

  saveProduct(p: Product) {
    p.isEdit = false;
  }

  deleteProduct(p: Product) {
    this.products = this.products.filter(x => x.id !== p.id);
  }

  goBack() {
    this.location.back(); // ✅ This will return to the *previous route or tab* dynamically
  }
}
