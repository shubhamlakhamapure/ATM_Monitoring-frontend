import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss']
})
export class LogoutComponent  implements OnInit {

constructor(private _authService: AuthService ) {

  
}

  ngOnInit() {
    this._authService.logOut();

  }
}
