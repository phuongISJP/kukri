import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { SocialMediaAccountDetailsComponent } from './social-media-account-details/social-media-account-details.component';

@Component({
  templateUrl: './social-media-accounts.component.html',
  styleUrls: ['./social-media-accounts.component.css']
})
export class SocialMediaAccountsComponent implements OnInit {

  constructor(private location: Location) { }

  ngOnInit() {
  }

  private componentRef;

  private get page() {
    return this.componentRef && this.componentRef.page;
  }
  private get titlePage() {
    return this.componentRef && this.componentRef.titlePage;
  }

  onActivate(componentRef) {
    this.componentRef = componentRef;
  }

  back() {
    this.location.back();
  }

  delete() {
    const childRouteComp = this.componentRef as SocialMediaAccountDetailsComponent;
    this.componentRef.delete();
  }
}
