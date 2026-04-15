import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // חשוב עבור הכפתורים ב-HTML

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './about.html'
})
export class About {}