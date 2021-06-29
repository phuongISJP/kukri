import { Component, OnInit } from '@angular/core';
import { influencerDashboardUrl } from '../shared/constants';

@Component({
  selector: 'app-user-redirection',
  templateUrl: './user-redirection.component.html',
  styleUrls: ['./user-redirection.component.css']
})
export class UserRedirectionComponent implements OnInit {

  signInUrl = influencerDashboardUrl + 'sign-in';

  constructor() { }

  ngOnInit() {
  }
}
