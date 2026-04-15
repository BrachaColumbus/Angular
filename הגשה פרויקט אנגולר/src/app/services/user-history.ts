import { Injectable } from '@angular/core';

// הגדרת מבנה הפעולה
export interface UserAction {
  name: string;      // שם הפעולה 
  productName: string; // שם המוצר
  date: Date;        // תאריך ושעה
}

@Injectable({
  providedIn: 'root'
})
export class UserHistoryService {
  private history: UserAction[] = [];

  // פונקציה להוספת פעולה חדשה
  addAction(actionName: string, product: string) {
    const newAction: UserAction = {
      name: actionName,
      productName: product,
      date: new Date() // יוצר אוטומטית את התאריך והשעה של הרגע
    };
    this.history.push(newAction);
    console.log('History updated:', this.history);
  }

  // פונקציה לקבלת כל ההיסטוריה
  getHistory() {
    return this.history;
  }
}