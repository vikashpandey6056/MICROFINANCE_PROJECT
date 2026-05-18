import {Component, Input, Output, EventEmitter} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.scss']
})
export class LoginComponent {

  @Input() showLogin = false;

  @Output() close = new EventEmitter<void>();

  closePopup() {
    this.close.emit();
  }

}