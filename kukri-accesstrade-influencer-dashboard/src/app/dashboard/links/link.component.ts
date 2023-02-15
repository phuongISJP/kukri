import { Component, OnInit } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {slider} from '../../shared/animations';

@Component({
  templateUrl: './link.component.html',
  styleUrls: ['./link.component.scss'],
  animations: [slider]
})
export class LinkComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  prepareRoute(outlet: RouterOutlet): boolean {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}
