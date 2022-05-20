import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherAccountService, Site, SiteService, siteStatus } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';
import { Location } from '@angular/common';

@Component({
  templateUrl: './social-media-account-info.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountInfoComponent extends CommonComponent {
  titlePage = 'Social Media Accounts';
  page = 'info';
  sites: Site[];
  backHref: string = '/dashboard/account';

  constructor(protected siteService: SiteService,
    protected router: Router,
    protected location: Location,
    protected publisherAccountService: PublisherAccountService) {
    super(siteService, router, location, publisherAccountService);
  }
  ngOnInit() {
    this.findSites();
  }

  getOtherName(site: Site): string {
    return site.name.split(' ').map(i => i.trim().charAt(0)).join('').toString().toUpperCase().slice(0, 3);
  }

  findSites() {
    this.siteService.listSites().subscribe(sites => {
      this.sites = sites;
      const approvedSite = sites.find(site => site.status == siteStatus.approved);
      this.siteService.setCurrentSiteId(approvedSite ? approvedSite.id : null)
    });
  }
}
