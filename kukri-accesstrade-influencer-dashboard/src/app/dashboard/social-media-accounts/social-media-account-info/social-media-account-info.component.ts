import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Site } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';

@Component({
  templateUrl: './social-media-account-info.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountInfoComponent extends CommonComponent {
  titlePage = 'Social Media Accounts';
  page = 'info';
  sites: Site[] = [
    new Site(1, "John Doe", "https://facebook.com/johndoe", "APPROVED", null, null, null, null, null, "FACEBOOK", "0 ~ 999"),
    new Site(2, "Insta Gram", "https://instagram.com/adamlevis", "APPROVED", null, null, null, null, null, "INSTAGRAM", "0 ~ 999"),
    new Site(3, "Fantasy Fruit", "https://facebook.com/fantasyfruit", null, null, null, null, null, null, "FACEBOOK", "0 ~ 999"),
    new Site(4, "John Doe", "https://twitter.com/johndoe", null, null, null, null, null, null, "TWITTER", "0 ~ 999"),
    new Site(5, "youtube", "https://youtube.com/johndoe", null, null, null, null, null, null, "YOUTUBE", "0 ~ 999"),
    new Site(6, "pinterest", "https://twitter.com/johndoefgfgggggggggggggggggggggggggggggggggggggggg", null, null, null, null, null, null, "PINTEREST", "0 ~ 999"),
    new Site(7, "John Doe", "https://twitter.com/johndoefgfgggggggggggggggggggggggggggggggggggggggg", null, null, null, null, null, null, "OTHER", "0 ~ 999")
  ]
  constructor() {
    super();
  }

  ngOnInit() {
    this.sortedSocialMediaAccount();
  }

  getOtherName(site: Site): string {
    return site.name.split(' ').map(i => i.trim().charAt(0)).join('').toString().toUpperCase();
  }
  sortedSocialMediaAccount() {
    this.sites = this.sites.sort((site1, site2) => {
      return site1.name.localeCompare(site2.name)
    });
  }
}
