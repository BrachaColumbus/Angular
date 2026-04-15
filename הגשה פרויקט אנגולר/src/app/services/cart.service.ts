import { Injectable } from '@angular/core';
import { UserHistoryService } from './user-history'; 
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: any[] = [];
  
constructor(private historyService: UserHistoryService) {}

addToCart(product: any) {
  this.items.push(product);
  // רישום הפעולה בהיסטוריה
  this.historyService.addAction('הוספה לסל', product.name);
}
  getItems() {
    return this.items;
  }

  getTotalPrice() {
    return this.items.reduce((total, prod) => total + prod.price, 0);
  }

  clearCart() {
    this.items = [];
    return this.items;
  }
removeFromCart(productId: number) {
  const product = this.items.find(i => i.id === productId);
  this.items = this.items.filter(item => item.id !== productId);
  
  if (product) {
    this.historyService.addAction('מחיקה מהסל', product.name);
  }
  return this.items;
}
}