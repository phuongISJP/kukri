import { Location } from '@angular/common';
import { Component, ViewChild, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { mainCategoryType } from 'src/app';
import { CreativeSummary } from 'src/app/shared';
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
  constructor(private router: Router, private location: Location, private activatedRoute: ActivatedRoute) {
    this.activatedRoute.queryParams.subscribe(queryParams => {
      this.keyword = queryParams.keyword;
    });
    this.initCategoryTypes();
  }

  initCategoryTypes() {
    this.campaignCategoryTypes = [];
    const url = this.router.url;
    let categoryByPath: string;
    if (url.indexOf('?') > 0 ) {
      categoryByPath = url.substring(url.lastIndexOf('/') + 1, url.indexOf('?'));
    } else {
      categoryByPath = url.split('/').pop();
    }
    for (const index in mainCategoryType) {
      const categoryType = mainCategoryType[index];
      this.campaignCategoryTypes.push(categoryType);
      if ( categoryByPath.toLowerCase() == categoryType.toLowerCase() ) {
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
    let searchKey = keyword;
    if (!keyword) {
      searchKey = null;
    }
    this.router.navigate([], {
      queryParams: {
        keyword: searchKey
      },
      replaceUrl: true
    });   
  }

  back() {
    this.location.back();
  }
}
