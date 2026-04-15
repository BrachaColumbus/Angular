import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Site } from './components/site/site';
import { ApiService } from './services/api';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Site],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  
 constructor(private api: ApiService) {
  this.api.getTestData().subscribe(data => {
    console.log('הנה הנתונים שהגיעו מה-API:', data);
  });
}
  protected readonly title = signal('vista');
}

