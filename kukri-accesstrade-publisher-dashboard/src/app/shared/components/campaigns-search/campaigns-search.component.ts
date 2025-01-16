import { AfterViewInit, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { CountCampaignSummariesRequest, DeviceService, Item, ItemGroup, SiteService } from 'src/app';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    apiParamValueSeparator,
    campaignApplications,
    campaignTypes
} from '../../constants';
import { CampaignSearchCondition } from '../../models';
import {
    CampaignService,
    CategoryService,
    GoogleChartsService,
    LocalStorageService,
    PublisherAccountService
} from '../../services';
import { Subscription } from 'rxjs/Subscription';
import { ItemValuesPipe } from '../../pipes';
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';
import { countCampaignSummaries } from '../../../store/actions/campaigns.actions';
import {
    CampaignsSearchMobileDialogComponent
} from '../campaigns-search-mobile-dialog/campaigns-search-mobile-dialog.component';

@Component({
  selector: 'app-campaigns-search',
  templateUrl: './campaigns-search.component.html',
  styleUrls: [ './campaigns-search.component.scss' ]
})
export class CampaignsSearchComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() tab: string;
  @Input() campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
  @Output() isExpanded = new EventEmitter<boolean>();
  @Output() allSelector = new EventEmitter<ItemGroup[]>();

  keyword: string;
  isLoading: boolean;
  isFailed = false;
  isSearchingConditionExpanded: boolean;

  campaignCategories: ItemGroup[] = [];
  campaignTypes: ItemGroup[] = [];
  countries: ItemGroup[] = [];
  campaignApplications: ItemGroup[] = [];
  selector: ItemGroup[] = [];
  selectedTabName = '';
  selectedCampaignCategories: Item[] = [];
  selectedCampaignTypes: Item[] = [];
  selectedCountries: Item[] = [];
  selectedCampaignApplications: Item[] = [];

  siteId: number;

  searchedKeyword = '';
  searchedCampaignCategories = '';
  searchedCampaignTypes = '';
  searchedCountries = '';
  searchedCampaignApplications = '';

  isFormChanged = false;

  isMobile = false;
  private isMobileSubscription: Subscription;

  get isEmptyForm() {
    return !this.keyword
      && (!this.selectedCampaignCategories || this.selectedCampaignCategories.length === 0)
      && (!this.selectedCampaignTypes || this.selectedCampaignTypes.length === 0)
      && (!this.selectedCampaignApplications || this.selectedCampaignApplications.length === 0)
      && (!this.selectedCountries || this.selectedCountries.length === 0);
  }

  get isDisabledClearAllButton() {
    return this.isEmptyForm;
  }

  get isDisabledSearchButton() {
    return (!this.isFormChanged) || this.isEmptyForm && !this.isFormChanged;
  }

  constructor(
    private campaignService: CampaignService,
    private googleChartsService: GoogleChartsService,
    protected localStorageService: LocalStorageService,
    protected publisherAccountService: PublisherAccountService,
    private categoryService: CategoryService,
    private router: Router,
    private itemValuesPipe: ItemValuesPipe,
    private siteService: SiteService,
    private store: Store<AppState>,
    private readonly deviceService: DeviceService,
    private readonly dialog: MatDialog,
  ) {
  }

  ngOnInit() {
    this.siteId = this.siteService.getCurrentSiteId();this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
    this.campaignTypes = [];
    this.campaignApplications = [];
    campaignTypes.forEach(campaignType => {
      campaignType.checked = false;
      this.campaignTypes.push(campaignType);
    });
    campaignApplications.forEach(campaignApplication => {
      campaignApplication.checked = false;
      this.campaignApplications.push(campaignApplication);
    });
    this.searchedKeyword = this.campaignSearchCondition.keyword;
    this.searchedCampaignCategories = this.campaignSearchCondition.campaignCategories;
    this.searchedCampaignTypes = this.campaignSearchCondition.campaignTypes;
    this.searchedCountries = this.campaignSearchCondition.countries;
    this.searchedCampaignApplications = this.campaignSearchCondition.campaignApplications;

        this.keyword = this.searchedKeyword ? this.searchedKeyword : '';
        this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
        this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
        this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];
        this.selectedCampaignApplications = this.searchedCampaignApplications ? this.transform( this.searchedCampaignApplications ) : [];
        this.updateValues();
    }

  ngAfterViewInit() {
    this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
      this.isMobile = isMobile;
    });
  }

  ngOnDestroy() {
    if (this.isMobileSubscription) {
      this.isMobileSubscription.unsubscribe();
    }
  }

  updateValues() {
    this.selector = this.selector.concat(campaignTypes);
    this.campaignTypes.forEach(campaignType => {
      this.selectedCampaignTypes.forEach(selectedCampaignType => {
        if (campaignType.value == selectedCampaignType.value) {
          campaignType.checked = true;
          selectedCampaignType.name = campaignType.name;
        }
      });
    });

    this.selector = this.selector.concat(campaignApplications);
    this.campaignApplications.forEach(campaignApplication => {
      this.selectedCampaignApplications.forEach(selectedCampaignApplication => {
        if (campaignApplication.value == selectedCampaignApplication.value) {
          campaignApplication.checked = true;
          selectedCampaignApplication.name = campaignApplication.name;
        }
      });
    });

    forkJoin([ this.categoryService.getCategories(), this.campaignService.findCustomerCountries() ]).subscribe(data => {
        const categories = data[0];
        const customerCountries = data[1];
        this.campaignCategories = categories;
        this.selector = this.selector.concat(this.campaignCategories);
        this.campaignCategories.forEach(campaignCategory => {
          this.selector = this.selector.concat(campaignCategory.items as ItemGroup[]);
          this.selectedCampaignCategories.forEach(selectedCampaignCategory => {
            if (campaignCategory.value == selectedCampaignCategory.value) {
              campaignCategory.checked = true;
              selectedCampaignCategory.name = campaignCategory.name;
            } else if (campaignCategory.items) {
              campaignCategory.items.forEach(item => {
                if (item.value == selectedCampaignCategory.value) {
                  item.checked = true;
                  selectedCampaignCategory.name = item.name;
                }
              });
            }
          });
        });

        this.countries = customerCountries;
        this.selector = this.selector.concat(this.countries);
        this.countries.forEach(country => {
          this.selectedCountries.forEach(selectedCountry => {
            if (country.value == selectedCountry.value) {
              country.checked = true;
              selectedCountry.name = country.name;
            }
          });
        });
        this.allSelector.emit(this.selector);
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        this.isFailed = true;
      });
  }

  onCampaignCategoryChanged(selectedCampaignCategories: ItemGroup[]) {
    this.selectedCampaignCategories = selectedCampaignCategories;
    this.isFormChanged = true;
  }

  onCampaignTypeChanged(selectedCampaignTypes: ItemGroup[]) {
    this.selectedCampaignTypes = selectedCampaignTypes;
    this.isFormChanged = true;
  }

  onCountryChanged(selectedCountries: ItemGroup[]) {
    this.selectedCountries = selectedCountries;
    this.isFormChanged = true;
  }

  onCampaignApplicationChanged(selectedCampaignApplications: ItemGroup[]) {
    this.selectedCampaignApplications = selectedCampaignApplications;
    this.isFormChanged = true;
  }

  search() {
    this.searchedKeyword = this.keyword;
    this.searchedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
    this.searchedCampaignTypes = this.itemValuesPipe.transform( this.selectedCampaignTypes, apiParamValueSeparator );
    this.searchedCampaignApplications = this.itemValuesPipe.transform( this.selectedCampaignApplications, apiParamValueSeparator );
    this.searchedCountries = this.itemValuesPipe.transform( this.selectedCountries, apiParamValueSeparator );
    this.allSelector.emit( this.selector );
    const condition = new CountCampaignSummariesRequest(
        this.siteId,
        this.searchedKeyword,
        this.searchedCampaignCategories,
        this.searchedCampaignTypes,
        this.searchedCampaignApplications,
        this.searchedCountries );
    this.store.dispatch( countCampaignSummaries( condition ) );
    this.navigateCampaignTab( ['dashboard/sites/campaigns/listing', this.tab] );
  }

  navigateCampaignTab(path: string[]) {
    this.router.navigate(path, {
      queryParams: {
        keyword: this.searchedKeyword.trim(),
        categories: this.searchedCampaignCategories,
        campaignTypes: this.searchedCampaignTypes,
        customerCountries: this.searchedCountries,
        campaignApplications: this.searchedCampaignApplications
      }, replaceUrl: true
    });
  }

  transform(searchedItem: string) {
    return searchedItem.split(apiParamValueSeparator).map(element => new Item('', element));
  }

  onClearKeyword() {
    this.keyword = '';
    this.search();
  }

  onClearAll() {
    this.keyword = '';
    this.selectedCampaignCategories = [];
    this.selectedCampaignTypes = [];
    this.selectedCountries = [];
    this.selectedCampaignApplications = [];
    this.isFormChanged = true;
  }

  onOpenCampaignsSearchMobileDialog() {
    const dialogConfig = {
      data: {
        keyword: this.keyword || '',
        campaignCategories: this.campaignCategories || [],
        selectedCampaignCategories: this.selectedCampaignCategories || [],
        campaignTypes: this.campaignTypes || [],
        selectedCampaignTypes: this.selectedCampaignTypes || [],
        campaignApplications: this.campaignApplications || [],
        selectedCampaignApplications: this.selectedCampaignApplications || [],
        countries: this.countries || [],
        selectedCountries: this.selectedCountries || [],
      },
      width: '100%',
      height: '100%',
      maxWidth: '100%',
      maxHeight: '100%',
    };
    this.dialog.open(CampaignsSearchMobileDialogComponent, dialogConfig).afterClosed().subscribe(data => {
      if (data) {
        this.keyword = data.keyword;
        this.selectedCampaignCategories = data.selectedCampaignCategories;
        this.selectedCampaignTypes = data.selectedCampaignTypes;
        this.selectedCampaignApplications = data.selectedCampaignApplications;
        this.selectedCountries = data.selectedCountries;
        this.search();
      }
    });
  }
}
