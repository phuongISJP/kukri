import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from 'src/app/shared/components/base.component';
import { siteStatus } from 'src/app/shared/constants/site';
import { Site } from 'src/app/shared/models/account-settings/site.model';
import { SiteService } from 'src/app/shared/services/site/site.service';

@Component({
  selector: 'app-add-more-account',
  templateUrl: './add-more-account.component.html',
  styleUrls: ['./add-more-account.component.css']
})
export class AddMoreAccountComponent extends BaseComponent implements OnInit {
  sites: Site[];

  constructor(
    private siteService: SiteService,
    private router: Router) {
    super();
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

  next() {
    this.router.navigate(['/dashboard/onboarding-question/second-question']);
  }

  redirectAddAccount() {
    this.router.navigate(['/dashboard/account/social-media-accounts/add-account']);
  }
}
