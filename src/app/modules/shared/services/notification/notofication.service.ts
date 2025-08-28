import { Injectable } from '@angular/core';
import { Notyf } from 'notyf';

@Injectable({
  providedIn: 'root',
})
export class NotoficationService {
  constructor() {}
  notyf = new Notyf({
    position: {
      x: 'center',
      y: 'bottom',
    },
  });
  trigger(console?: boolean) {
    let message = 'Were still working on this feature.';
    if (console) message = 'Thank you for your order!';
    this.notyf.success({
      message: message,
      dismissible: true,
      duration: 3500,
    });
  }
}
