import { Component, OnInit } from '@angular/core';
import { influencerDashboardUrl } from '../shared/constants';
import { ActivatedRoute } from "@angular/router";
import { StringService } from "../shared/services/common/string.service";

@Component({
  selector: 'app-user-redirection',
  templateUrl: './user-redirection.component.html',
  styleUrls: ['./user-redirection.component.css']
})
export class UserRedirectionComponent implements OnInit {

  signInUrl = influencerDashboardUrl + 'sign-in';
    userAgent: string = "";

  constructor( private activatedRoute: ActivatedRoute ) {
  }

  ngOnInit() {
      const userAgent = window.navigator.userAgent;
      this.userAgent = userAgent;
      let queryParams = this.generateQueryParams();
      let questionMark = queryParams ? "?" : "";
      this.signInUrl = `${this.signInUrl}${questionMark}${queryParams}`;
  }

  generateQueryParams() {
      let queryParams = this.activatedRoute.snapshot.queryParams;
      let pairOfParams: string[] = [];
      for ( let paramName in queryParams ) {
          let encodedParamValue = StringService.encodeURICustom( queryParams[paramName] );
          pairOfParams.push( `${paramName}=${encodedParamValue}` );
      }
      return pairOfParams.join( "&" );
  }
}
