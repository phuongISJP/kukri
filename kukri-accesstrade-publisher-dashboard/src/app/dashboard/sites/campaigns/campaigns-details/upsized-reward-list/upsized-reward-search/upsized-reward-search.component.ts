import {
    AfterViewInit,
    Component,
    EventEmitter,
    Input,
    OnDestroy,
    OnInit,
    Output
} from '@angular/core';
import { MatDialog } from '@angular/material';

import { Subscription } from 'rxjs/Subscription';

import {
    CampaignService,
    DeviceService,
    Item,
    LocalStorageService,
    PublisherAccountService,
    SiteService,
    upsizedRangeLabels
} from '../../../../../../shared';
import {
    UpsizedRewardSearchMobileDialogComponent
} from '../upsized-reward-search-mobile-dialog/upsized-reward-search-mobile-dialog.component';
import { DropdownPosition } from '@ng-select/ng-select';

@Component( {
    selector: 'app-upsized-reward-search',
    templateUrl: './upsized-reward-search.component.html',
    styleUrls: ['./upsized-reward-search.component.scss'],
} )
export class UpsizedRewardSearchComponent implements OnInit, AfterViewInit, OnDestroy {
    @Input() campaignId!: number;
    @Input() campaignsForSelector: Item[] = [];
    @Output() showRewards: EventEmitter<any> = new EventEmitter<any>();
    @Input() rangeLabels = upsizedRangeLabels;
    @Input() dropdownPosition: DropdownPosition = 'top';
    initPeriod: string;
    isLoading = false;
    keyword = '';
    searchedCampaigns: Item[] = [];
    selectedCampaign: Item;
    isMobile = false;
    isMobileSubscription: Subscription;
    selectedCategories: Item[];
    isCampaignSearchVisible: boolean;

    constructor(
        protected readonly localStorageService: LocalStorageService,
        protected readonly publisherAccountService: PublisherAccountService,
        protected readonly campaignService: CampaignService,
        protected readonly siteService: SiteService,
        private readonly deviceService: DeviceService,
        private readonly dialog: MatDialog,
    ) {
    }

    ngOnInit() {
        this.searchedCampaigns = [...this.campaignsForSelector];
        this.dropdownPosition = this.searchedCampaigns.length < 4 ? 'bottom' : 'top';
        this.initPeriod = this.rangeLabels[0];
        this.selectedCampaign = this.campaignsForSelector.find( item => item.value === this.campaignId );
    }

    ngAfterViewInit() {
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe( isMobile => {
            this.isMobile = isMobile;
        } );
    }

    ngOnDestroy() {
        if ( this.isMobileSubscription ) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    openUpsizedRewardSearchMobileDialog() {
        const dialogConfig = {
            data: {
                campaigns: this.campaignsForSelector || [],
                selectedCampaign: this.selectedCampaign || null,
                initPeriod: this.initPeriod,
            },
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
        };
        this.dialog.open( UpsizedRewardSearchMobileDialogComponent, dialogConfig ).afterClosed().subscribe( data => {
            if ( data ) {
                this.selectedCampaign = data.selectedCampaign;
                this.initPeriod = data.initPeriod;
                this.search();
            }
        } );
    }

    searchCampaign() {
        this.onCampaignSearchInputClicked();
        if ( this.keyword.trim().length === 0 ) {
            this.searchedCampaigns = [...this.campaignsForSelector];
            return;
        }
        this.searchedCampaigns = this.campaignsForSelector.reduce( ( acc, item ) => {
            if ( item.name.toLowerCase().indexOf( this.keyword.toLowerCase() ) > -1 ) {
                acc.push( item );
            }
            return acc;
        }, [] );
        this.dropdownPosition = this.searchedCampaigns.length < 4 ? 'bottom' : 'top';
    }

    onClearKeyword() {
        this.keyword = '';
        this.selectedCampaign = null;
        this.searchCampaign();
    }

    search() {
        const payload = {
            campaignId: this.selectedCampaign.value,
            periodLabel: this.initPeriod
        };
        this.onClearKeyword();
        this.showRewards.emit(payload);
    }

    campaignChange( event: Item ) {
        this.selectedCampaign = event;
    }

    onPeriodChanged( event: string ) {
        this.initPeriod = event;
    }

    stopPropagation( event: Event ): void {
        event.stopPropagation();
    }

    private onCampaignSearchInputClicked() {
        this.isCampaignSearchVisible = true;
        const campaignSearchInput = document.getElementById('campaign-search-input');
        if (campaignSearchInput) {
            campaignSearchInput.setAttribute('aria-expanded', 'true');
            const parentMatFormFieldInfix = campaignSearchInput.parentElement;
            if (parentMatFormFieldInfix) {
                setTimeout(() => parentMatFormFieldInfix.classList.add('open', 'none-animation'), 0);
            }
        }
    }
}
