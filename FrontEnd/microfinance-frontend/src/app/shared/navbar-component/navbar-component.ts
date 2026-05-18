import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoginComponent } from '../../auth/login-component/login-component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-navbar-component',
  imports: [RouterLink, CommonModule,LoginComponent],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.scss'
})
export class NavbarComponent {

  isLoginOpen = false;

  openLogin(event: Event) {
  event.preventDefault();
  this.isLoginOpen = true;
}

  closeLogin() {
    this.isLoginOpen = false;
  }

}
