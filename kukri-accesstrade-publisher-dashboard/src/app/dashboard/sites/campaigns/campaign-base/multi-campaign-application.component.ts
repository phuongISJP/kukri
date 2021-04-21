import { Response } from "@angular/http";
import {
	ResponseMessageAfterApplyCampaign,
	ResponseStatusCodes,
} from "../../../../shared/constants";
import { Campaign, PopupConfiguration } from "../../../../shared/models";
import {
	CampaignTabService,
	SiteService,
	CampaignService,
	LocalStorageService,
	PublisherAccountService
} from '../../../../shared/services';
import { CampaignSearchBaseComponent } from "../campaign-base";

export class MultiCampaignApplicationComponent extends CampaignSearchBaseComponent {
	campaigns: Campaign[];
	responseMessage: string;
	isLoading: boolean = false;
	isApplied: boolean;
	isFailed: boolean;
	isApplicationConfirmationPopupAllowed: boolean;
	applicationConfirmationPopupConfiguration: PopupConfiguration;

	constructor( protected siteService: SiteService, protected  campaignService: CampaignService, 
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService) {
        super( campaignTabService, localStorageService, publisherAccountService);
        this.isApplicationConfirmationPopupAllowed = false;
		this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
	}

	ngOnInit(){};

	apply() {
		this.isLoading = true;
		this.isApplied = false;
		this.isFailed = false;

		let siteId = this.siteService.getCurrentSiteId();
		let selectedCampaignIds: number[] = [];

		for ( let i: number = 0; i < this.campaigns.length; i++ ) {
			if ( this.campaigns[ i ].isSelected ) {
				selectedCampaignIds.push( this.campaigns[ i ].id );
			}
		}

		this.campaignService.applyCampaignsAndGetResponseStatus( siteId, selectedCampaignIds ).subscribe(
			( responseStatus: number ) => {
				if ( responseStatus ) {
					this.setMessageAfterApplyCampaign( responseStatus );
					this.ngOnInit();
				} else {
					this.responseMessage = ResponseMessageAfterApplyCampaign.unknown;
					this.isFailed = true;
					this.isLoading = false;
				}
			},
			( error: Response ) => {
				this.setMessageAfterApplyCampaign( error.status );
			}
		);
	}

	setMessageAfterApplyCampaign( status: number ): void {
		this.responseMessage = ResponseMessageAfterApplyCampaign[ status ] ? ResponseMessageAfterApplyCampaign[ status ] : ResponseMessageAfterApplyCampaign.unknown;
		if ( status == ResponseStatusCodes.ok || status == ResponseStatusCodes.accepted ) {
			this.isFailed = false;
			this.isApplied = true;
		} else {
			this.isFailed = true;
			this.isLoading = false;
		}
	}

	showConfirmationBeforeApplying(): void {
		this.applicationConfirmationPopupConfiguration = this.campaignService.getApplicationConfirmationPopupConfiguration();
		this.isApplicationConfirmationPopupAllowed = true;
		console.log(this.isApplicationConfirmationPopupAllowed);
	}

	handleApplicationConfirmationPopupResult( isConfirmed: boolean ): void {
		this.isApplicationConfirmationPopupAllowed = false;
		if ( isConfirmed ) {
			this.apply();
		}
	}
}