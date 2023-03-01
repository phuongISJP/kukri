import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs-compat/observable/forkJoin';
import { CategoryService, Item, ItemGroup, PublisherAccountService, SiteService, SocialMediaAccountProgresses } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';
import { Location } from '@angular/common';

@Component({
  selector: 'edit-social-account-selector',
  templateUrl: '../common/common.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountEditorComponent extends CommonComponent implements AfterViewInit{
  @Input() submitButton = SocialMediaAccountProgresses.EDIT_ACCOUNT_SUBMIT_BUTTON_NAME;
  page = SocialMediaAccountProgresses.EDIT_ACCOUNT_PAGE_NAME;
  currentSiteId: number;
  isLoading: boolean = false;
  @ViewChild('focus', {static: false}) inputFocus : ElementRef;
  constructor(
    protected siteService: SiteService,
    protected route: ActivatedRoute,
    protected router: Router,
    protected categoryService: CategoryService,
    protected location: Location,
    protected publisherAccountService: PublisherAccountService) {
    super(siteService, router, location, publisherAccountService);
    this.titlePage = SocialMediaAccountProgresses.EDIT_ACCOUNT_TITLE;
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.inputFocus.nativeElement.focus(), 600);
  }

  ngOnInit() {
    this.isNew = false;
    this.getCurrentSiteIdFromPathParam();
    this.initSiteData();
  }

  getCurrentSiteIdFromPathParam() {
    this.route.params.subscribe(params => {
      this.currentSiteId = params.accountId;
    });
  }

  initSiteData() {
    this.isLoading = true;
    forkJoin([
      this.siteService.getSite(this.currentSiteId),
      this.categoryService.getCategories()
    ]).subscribe(
      ([siteDetails, categories]) => {
        this.site = siteDetails;
        this.site.id = this.currentSiteId;
        this.socialMediaAccountName = this.site.name;
        this.socialMediaAccountUrl = this.site.url;
        if(this.isOnboardingQuestion){
          this.socialMediaAccountName = '';
          this.socialMediaAccountUrl = '';
        }
        this.totalFollowers = this.site.totalFollowerLevel;
        this.initTotalFollowerLevels();
        this.selectedPromotionCategories = this.site.categories.map(category => new Item(category.name, category.value, true));
        const promotionCategoriesData = categories;
        promotionCategoriesData.forEach(data => {
          if (this.site.categories) {
            if (this.site.categories.some(category => category.name === data.name)) {
              let items: Item<any>[] = [];
              if (data.items) {
                data.items.forEach(item => {
                  if (this.site.categories.find(category => category.name === item.name)) {
                    items.push(new Item<any>(item.name, item.value, true));
                  } else {
                    items.push(new Item<any>(item.name, item.value, false));
                  }
                })
              }
              this.promotionCategories.push(new ItemGroup<any>(data.name, data.value, items, true));
            }
            else if (data.items) {
              let items: Item<string>[] = [];
              data.items.forEach(item => {
                if (this.site.categories.find(category => category.name === item.name)) {
                  items.push(new Item<string>(item.name, item.value, true));
                } else {
                  items.push(new Item<string>(item.name, item.value, false));
                }
              })
              this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, items, false));
            }
            else {
              this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false));
            }
          } else {
            this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false));
          }
          this.isLoading = false;
        });
      });
  }

  initTotalFollowerLevels() {
    if (this.totalFollowers !== "EMPTY") {
      this.totalFollowerLevels.forEach(totalFollowerLevel => {
        if (totalFollowerLevel.level === this.totalFollowers) {
          totalFollowerLevel.checked = true;
        } else {
          totalFollowerLevel.checked = false;
        }
      })
    }
  }
}