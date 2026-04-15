import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html', // ודאי שיש לך קובץ כזה בתיקייה
  styleUrl: './checkout.css'     // ודאי שיש לך קובץ כזה בתיקייה
})
export class Checkout {
  totalAmount: number = 0;

  constructor(private cartService: CartService, private router: Router) {
    this.totalAmount = this.cartService.getTotalPrice();
  }

  processOrder() {
    alert('ההזמנה בוצעה בהצלחה!');
    this.cartService.clearCart();
    this.router.navigate(['/']); // חוזר לדף הבית
  }
}