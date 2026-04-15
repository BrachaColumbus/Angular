import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceColorPipe } from '../../pipes/price-color-pipe';
import { CartService } from '../../services/cart.service'; // ייבוא השירות
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,PriceColorPipe,RouterLink], 
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  constructor(private cartService: CartService) {}
  // המשתנה ששומר את המוצר שנבחר כרגע
  selectedProduct: any = null;

  // רשימת המוצרים 
  allProducts = [
    { id: 1, name: 'אוהל זוגי', price: 450, category: 'קמפינג', description: 'קל ונוח', image: 'tent.gif', longDescription: 'אוהל זוגי קל משקל, נח ומאורר,ומתקפל לגודל קטן וקומפקטי...' },
    { id: 2, name: 'תרמיל טיולים', price: 800, category: 'תיקים', description: 'עמיד למים', image: 'bag.png', longDescription: 'תרמיל ענק לטיול נוח ומרופד , מכיל את כל מה שצריך לטיולים ארוכים במיוחד...' },
    { id: 3, name: 'שקי שינה', price: 300, category: 'קמפינג', description: 'חמים ונעים', image: 'sleeping-bag.jpg', longDescription: 'שקי שינה חמים ונעימים במיוחד, מתאימים לכל עונות השנה...' },
    { id: 4, name: 'פנס ראש', price: 150, category: 'אביזרים', description: "עוצמתי במיוחד", image: 'headlamp.jpg', longDescription: 'פנס ראש קל משקל, עמיד למים, עם תאורה חזקה במיוחד, עם סוללה שמחזיקה 12 שעות רצוף!!...' }, 
    { id: 5, name: 'סנדלי שורש ', price: 420, category: 'נעליים', description: 'קומפקטי ונוח', image: 'sandals.webp', longDescription: "סנדלי שורש המקורי!! הכי נוחות!!אל תתפתו לחיקויים..." },
    { id: 6, name: 'נעלי הרים', price: 350, category: "נעליים", description: 'נוח במיוחד', image: 'shoose.jpg', longDescription: "נעלי הרים גבוהות, נוחות מאוד" },
    { id: 7, name: 'גזיה', price: 200, category: 'אביזרים', description: 'איכותית מאוד', image: 'stove.png', longDescription: "גזיה קומפקטית ונוחה, קלה לשימוש, מתאימה לכל סוגי הבישול בטבע..." },
    { id: 8, name: 'ערכת עזרה ראשונה', price: 100, category: 'אביזרים', description: 'חובה לכל מטייל', image: 'help.jpg', longDescription: "ערכת עזרה ראשונה קומפקטית ומלאה, כוללת כל מה שצריך לטיפול בפציעות קטנות בטיול..." },
    { id: 9, name: 'מזרן מתנפח', price: 250, category: 'קמפינג', description: 'נוח במיוחד', image: 'mat.jpg', longDescription: "מזרן מתנפח קל משקל, נוח במיוחד, מתקפל לגודל קטן וקומפקטי..." },
    { id: 10, name: 'כובע רחב שוליים', price: 80, category: 'אביזרים', description: 'מגן מפני השמש', image: 'hat.jpg', longDescription: "כובע רחב שוליים, מגן מצוין מפני השמש, מתאים לגבר ולאישה  ..." },
    { id: 11, name: 'מנגל נייד', price: 350, category: 'אביזרים', description: 'קל לנשיאה', image: 'gril.jpg', longDescription: "מנגל נייד קומפקטי וקל לנשיאה, מתאים לבישול בטבע..." },
    { id: 12, name: 'קרוקס להליכה במים ', price: 120, category: 'נעליים', description: '   למסלולים רטובים', image: 'watershoes.jpg', longDescription: "מפסיקים לדרוך על אבנין,להידקר מקוצים-נעלי קרוקס להליכה נוחה במים-לובשים ומורידים בפשטות בלי צורך לייבש אותם.." },
    { id: 13, name: 'תיק שלוקר', price: 90, category: 'תיקים', description: 'הופך את הטיול לנוח יותר', image: 'shloker.webp', longDescription: " די לעצירות שתיה כל רגע !! שלוקר שצמוד לכל מטייל , והמים זמינים תוך כדי הליכה!ועוד סוד מן השטח___הרבה יותר כיף לשתות מהשלוקר כך שגם הרווחתם שתיה מספקת במהלך הטיול..." },
    { id: 14, name: 'מנשא', price: 230, category: 'תיקים', description: 'לטייל עם הילדים??זה אפשרי!!', image: 'TREX.webp', longDescription: "מנשא לפעוטות עד 15 קג נח ומרופד,חזק ובטוח!!" },
  ];

  openDetails(product: any) {
    this.selectedProduct = product;
    console.log("Product selected:", product.name);
  }

  // פונקציה לסגירת החלון הקופץ
  closeDetails() {
    this.selectedProduct = null;
  }
  // משתנה שיחזיק את המחלקה הנבחרת. בהתחלה נציג את 'הכל'.
selectedCategory: string = 'הכל';

// פונקציה שמשנה את המחלקה הנבחרת כשלוחצים על כפתור
setCategory(category: string) {
  this.selectedCategory = category;
}
cart: any[] = [];

addToCart(product: any) {
    this.cartService.addToCart(product); // שולח ל-Service
    alert(product.name + " נוסף לסל!");
    this.closeDetails();
  }
}

