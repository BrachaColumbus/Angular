import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'priceColor',
  standalone: true
})
export class PriceColorPipe implements PipeTransform {
  
  constructor(private sanitizer: DomSanitizer) {}

transform(price: number, category: string): SafeHtml {
  let color = 'black';

  if (category === 'קמפינג') color = 'green';
  if (category === 'תיקים') color = 'blue';
  if (category === 'נעליים') color = 'brown';
  if (category === 'אביזרים') color = 'orange';

  const formattedPrice = price.toFixed(2);
  
  const html = `<span style="color: ${color}; font-weight: bold;">${formattedPrice} ₪</span>`;
  
  return this.sanitizer.bypassSecurityTrustHtml(html);
}}