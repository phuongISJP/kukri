import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService, ItemGroup, PublisherAccountService, Site, SiteService, SocialMediaAccountProgresses } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';
import { Location } from '@angular/common';

@Component({
  selector: 'add-social-account-selector',
  templateUrl: '../common/common.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class AddAccountComponent extends CommonComponent implements AfterViewInit{
  @Input() submitButton = SocialMediaAccountProgresses.ADD_ACCOUNT_SUBMIT_BUTTON_NAME;
  page = SocialMediaAccountProgresses.ADD_ACCOUNT_PAGE_NAME;
  @ViewChild('focus', {static: false}) inputFocus : ElementRef;
  constructor(protected siteService: SiteService,
    protected router: Router,
    protected categoryService: CategoryService,
    protected location: Location,
    protected publisherAccountService: PublisherAccountService) {
    super(siteService, router, location, publisherAccountService);
    this.titlePage = SocialMediaAccountProgresses.ADD_ACCOUNT_TITLE;
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.inputFocus.nativeElement.focus(), 500);
  }

  ngOnInit() {
    this.isNew = true;
    this.site = new Site;
    this.initTotalFollowerLevels();
    this.findCategories();
  }

  findCategories() {
    this.categoryService.getCategories().subscribe(categories => {
      categories.forEach(data => {
        this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false, false));
      });
    });
  }

  initTotalFollowerLevels() {
    this.totalFollowerLevels.forEach(totalFollowerLevel => {
      totalFollowerLevel.checked = false;
    })
    this.totalFollowerLevels[0].checked = true;
    this.totalFollowers = this.totalFollowerLevels[0].level;
  }
}
