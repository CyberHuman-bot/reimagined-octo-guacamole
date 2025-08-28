import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  // Replace with your RPi IP and port
  private serverUrl = 'http://192.168.1.100:3000/order';

  constructor(private http: HttpClient) {}

  // Send the order payload to the server
  sendOrderToServer(orderData: any): Observable<any> {
    return this.http.post(this.serverUrl, orderData);
  }
}
