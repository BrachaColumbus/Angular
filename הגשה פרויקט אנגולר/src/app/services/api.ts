import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos/1';

  constructor(private http: HttpClient) { }

  // פונקציה שמביאה נתון מהאינטרנט
  getTestData(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}