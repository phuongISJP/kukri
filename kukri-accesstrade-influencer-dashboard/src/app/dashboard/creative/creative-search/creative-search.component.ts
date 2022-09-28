import { Location } from '@angular/common';
import { Component, ViewChild, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { env } from 'src/environments/environment';
import { mainCategoryType } from 'src/app';
import { CreativeSummary, localStorageName, PublisherAccountService } from 'src/app/shared';
import { CreativeResultComponent } from './creative-result/creative-result.component';

@Component({
  selector: 'app-creative-search',
  templateUrl: './creative-search.component.html'
})
export class CreativeSearchComponent {

  @ViewChild('result', {static: false}) result: CreativeResultComponent;
  campaignCategoryTypes: string[] = [];
  selectedCampaignCategoryType: string;
  selectedCampaignCategoryTypeIndex: string;
  keyword: string = "";
  creativeSummaries: CreativeSummary[];
  categoryByPath: string = "";
  inpageLink: string;
  hasPageLink: boolean = false;

  constructor(private router: Router, private location: Location, private activatedRoute: ActivatedRoute, private publisherAccountService: PublisherAccountService) {
    this.activatedRoute.queryParams.subscribe(queryParams => {
      this.keyword = queryParams.keyword;
    });
    this.initCategoryTypes();
  }

  ngOnInit() {
      this.getInPageLink();
  }

  initCategoryTypes() {
    this.campaignCategoryTypes = [];
    this.categoryByPath = this.router.url.split('/').pop().split('?')[0];
    for (const index in mainCategoryType) {
      const categoryType = mainCategoryType[index];
      this.campaignCategoryTypes.push(categoryType);
      if ( this.categoryByPath.toLowerCase() == categoryType.toLowerCase() ) {
        this.selectedCampaignCategoryType = categoryType;
        this.selectedCampaignCategoryTypeIndex = index;
      }
    }

    if (this.selectedCampaignCategoryType == null) {
      this.router.navigate(['/dashboard']);
    }
  }

  selectMainCategoryType(type: string) {
    this.router.navigate(['dashboard', type.toLowerCase()], {replaceUrl: true});
  }

  redirectSearch(keyword: string) {
    let searchKeyword = keyword;
    if ( this.selectedCampaignCategoryType === mainCategoryType.ECOMMERCE ) {
      if (keyword) {
        this.router.navigate(['dashboard/search'], {
          queryParams: {
            keyword: keyword,
            campaignCategoryType: this.selectedCampaignCategoryTypeIndex,
            categoryPage: 1
          }
        });
      }
    } else {
      if ( !keyword ) {
        searchKeyword = null;
      }
      this.router.navigate([], {
        queryParams: {
          keyword: searchKeyword
        },
        replaceUrl: true
      });
    }
  }

  back() {
    this.location.back();
  }

  getInPageLink() {
    this.publisherAccountService.generateSingleSignOnKey().subscribe((res: string) => {
      const aes256Secret = res;
      this.inpageLink = env.inpageLink + `${aes256Secret}`;
      this.hasPageLink = env.allowAccessInpageLinks[localStorage.getItem(localStorageName.countryCode)];
    });
  }
}
