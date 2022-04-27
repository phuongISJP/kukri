import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { SocialMediaAccountDetailsComponent } from './social-media-account-details/social-media-account-details.component';
import { Router } from '@angular/router';

@Component({
  templateUrl: './social-media-accounts.component.html',
  styleUrls: ['./social-media-accounts.component.css']
})
export class SocialMediaAccountsComponent implements OnInit {

  constructor(private location: Location,
    private router: Router) { }

  ngOnInit() {
  }

  private componentRef;

  private get page() {
    return this.componentRef && this.componentRef.page;
  }
  private get titlePage() {
    return this.componentRef && this.componentRef.titlePage;
  }
  private get backHref() {
    return this.componentRef && this.componentRef.backHref;
  }

  onActivate(componentRef) {
    this.componentRef = componentRef;
  }

  back() {
    if (this.componentRef.backHref) {
      this.router.navigate([this.componentRef.backHref]);
    } else {
      this.location.back();
    }
  }

  delete() {
    const childRouteComp = this.componentRef as SocialMediaAccountDetailsComponent;
    this.componentRef.delete();
  }
}
