import { Component, OnInit } from '@angular/core';
import { influencerDashboardUrl } from '../shared/constants';
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: 'app-user-redirection',
  templateUrl: './user-redirection.component.html',
  styleUrls: ['./user-redirection.component.css']
})
export class UserRedirectionComponent implements OnInit {

  signInUrl = influencerDashboardUrl + 'sign-in';

  constructor( private activatedRoute: ActivatedRoute ) {
  }

  ngOnInit() {
      let queryParams = this.generateQueryParams();
      let questionMark = queryParams ? "?" : "";
      this.signInUrl = `${this.signInUrl}${questionMark}${queryParams}`;
  }

  generateQueryParams() {
      let queryParams = this.activatedRoute.snapshot.queryParams;
      let pairOfParams: string[] = [];
      for ( let paramName in queryParams ) {
          pairOfParams.push( `${paramName}=${queryParams[paramName]}` );
      }
      return pairOfParams.join( "&" );
  }
}
