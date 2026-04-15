import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service'; 
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  myItems: any[] = [];
  total: number = 0;

  // הזרקת השירות לתוך הקומפוננטה
  constructor(private cartService: CartService) {}

  ngOnInit() {
    // משיכת הנתונים מהמחסן (Service) ברגע שהדף נטען
    this.myItems = this.cartService.getItems();
    this.total = this.cartService.getTotalPrice();
  }
  removeItem(productId: number) {
  this.myItems = this.cartService.removeFromCart(productId);
    this.total = this.cartService.getTotalPrice();
  }
  
}