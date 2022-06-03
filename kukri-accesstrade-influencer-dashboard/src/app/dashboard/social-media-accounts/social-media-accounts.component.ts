import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { slider } from 'src/app/shared/animations/route-transition.animation';


@Component({
  templateUrl: './social-media-accounts.component.html',
  styleUrls: ['./social-media-accounts.component.css'],
  animations: [slider]
})
export class SocialMediaAccountsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  prepareRoute(outlet: RouterOutlet): boolean {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}
