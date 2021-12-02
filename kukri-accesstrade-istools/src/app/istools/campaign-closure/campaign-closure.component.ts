import { CampaignClosureSummary } from './../../shared/models/campaign-closure/campaign-closure-summary.model';
import { CampaignClosure } from './../../shared/models/campaign-closure/campaign-closure.model';
import { campaignClosureStatus, lastMonth, statusToChanges } from './../../shared/constants/campaign-closure';
import { Component, OnInit } from '@angular/core';
import { env } from "../../../environments/environment";
import {
    CampaignService,
    CountryService, DateRangePickerService, MomentService,
} from '../../shared/services';
import {
    hasCampaignChildren,
    hasSearchCampaignButton,
    campaignPlaceHolder,
    campaignElementId,
    tablePageSizes,
    apiParamValueSeparator
} from '../../shared/constants';
import {
    CampaignClosureConditions,
    Country,
    Item,
    PopupConfiguration,
} from '../../shared/models';
import { forkJoin } from "rxjs";
import { ItemValuesPipe } from 'src/app/shared/pipes/common/item-values.pipe';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';

@Component( {
    selector: 'app-campaign-closure',
    templateUrl: './campaign-closure.component.html',
    styleUrls: ['./campaign-closure.component.css']
} )

export class CampaignClosureComponent implements OnInit {

    isLoading: boolean;
    countries: Country[] = [];
    selectedCountryCode: string = "";
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    conditions: CampaignClosureConditions;
    hasCampaignChildren: boolean = hasCampaignChildren;
    selectedCampaignNames: Item[] = [];
    monthRangePicker: any;
    campaignClosureStatus = campaignClosureStatus;
    selectedCampaignClosureStatus = campaignClosureStatus.validating;
    hasSearchCampaignButton: boolean = hasSearchCampaignButton;
    campaignNames: Item[] = [];
    isFailed: boolean = false;
    campaignPlaceHolder: string = campaignPlaceHolder;
    campaignElementId: string = campaignElementId;
    campaignClosures: CampaignClosure[] = [];
    currencyCode: string;
    campaignClosureSummary: CampaignClosureSummary = new CampaignClosureSummary();
    currentPageSize: number = 10;
    currentPage: number = 1;
    firstText: string = 'First';
    lastText: string = 'Last';
    totalItems: number;
    tablePageSizes = tablePageSizes;
    statusToChange: string;
    showCloseCampaignPopup = false;
    showFinishValidatePopup = false;
    closeConfirmationPopupConfiguration = new PopupConfiguration();
    finishValidateConfirmationPopupConfiguration = new PopupConfiguration();
    checkList: boolean[] = [];
    isAllChecked: boolean = false;
    campaignClosurePages: Record<string, string>;

    constructor(
        private countryService: CountryService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private campaignService: CampaignService,
        private campaignClosureService: CampaignClosureService,
        protected itemValuesPipe: ItemValuesPipe) { }

    ngOnInit(): void {
        this.initCountryCode();
        this.initDefaultCondition();
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.setStatusToChange();
    }

    initCountryCode(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
            )
    }

    initDefaultCondition(): void {
        let fromDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        let toDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        this.conditions = new CampaignClosureConditions( fromDate, toDate );
    }

    onCampaignChanged( selectedCampaignNames: Item[] ): void {
        this.selectedCampaignNames = selectedCampaignNames;
    }

    onMonthRangeSelected( momentRange: any ) {
        this.conditions.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.toMonth = this.momentService.formatMonth( momentRange.end );
    }

    initMonthRangePicker( fromMonth: string, toMonth: string ): void {
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerCampaignClosureOptions( fromMonth, toMonth );
    }

    initCheckList() {
        this.checkList = [];
        this.campaignClosures.forEach(() => this.checkList.push( false ) );
    }

    loadCampaigns( inputCondition: string ): void {
        this.isLoading = true;
        this.campaignService.getCampaigns( inputCondition, this.selectedCountryCode )
            .subscribe( campaignNames => {
                this.campaignNames = campaignNames;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    hasApprovedAndPendingCountry(): boolean {
        return this.selectedCountryCode == "MY" || this.selectedCountryCode == "SG";
    }

    changeCountry( countryCode: any ) {
        this.selectedCountryCode = countryCode;
        const selectedCampaignClosureStatus = this.conditions.selectedCampaignClosureStatus;
        this.conditions.selectedCampaignClosureStatus = ( !this.hasApprovedAndPendingCountry()
            && selectedCampaignClosureStatus === campaignClosureStatus.approvedAndPendingForMerchantPayment )
            ? campaignClosureStatus.validating : selectedCampaignClosureStatus;
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.campaignClosureService.getPagingCampaignClosures(this.campaignClosurePages[pageNo]).subscribe(
            result => {
                this.campaignClosures = result.content;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    pageChanged( event: any ): void {
        this.setPage( event.currentPage );
        this.initCheckList();
        this.isAllChecked = false;
    }

    search() {
        this.setStatusToChange();
        this.initCheckList();
        this.selectedCampaignClosureStatus = this.conditions.selectedCampaignClosureStatus;
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform(this.selectedCampaignNames, apiParamValueSeparator);
        this.isLoading = true;

        forkJoin([
            this.campaignClosureService.getDefaultCampaignClosures(this.conditions),
            this.campaignClosureService.getCampaignClosureSummary(this.conditions)
        ]).subscribe(
            ([campaignClosure, campaignClosureSummary]) => {
                this.campaignClosures = campaignClosure.content;
                this.campaignClosurePages = campaignClosure.pages;
                this.totalItems = Object.keys(this.campaignClosurePages).length * this.currentPageSize;
                this.campaignClosureSummary = campaignClosureSummary.summary;
                this.currencyCode = campaignClosureSummary.currency;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    confirm() {
        if ( this.statusToChange === statusToChanges.close ) {
            this.setCloseCampaignPopup();
        } else {
            this.setFinishValidationPopup();
        }

    }

    confirmPopup( confirmed: any ) {
        if ( confirmed ) {
            this.processUpdateStatus();
        } else {
            this.showCloseCampaignPopup = false;
            this.showFinishValidatePopup = false;
        }
    }

    checkItem( index: number ) {
        this.checkList[index] = !this.checkList[index];
        if ( this.checkList.filter( item => item === true ).length === this.checkList.length ) {
            this.isAllChecked = true;
        } else {
            this.isAllChecked = false;
        }
    }

    checkAll() {
        this.isAllChecked = !this.isAllChecked;
        if ( this.isAllChecked ) {
            this.checkList = this.checkList.map( item => item = true );
        } else {
            this.checkList = this.checkList.map( item => item = false );
        }
    }

    processUpdateStatus() {
        this.isLoading = true;
        let campaignClosureIds: number[] = [];
        for (let index = 0; index < this.checkList.length; index++) {
            if (this.checkList[index]) {
                campaignClosureIds.push(this.campaignClosures[index].id);
            }
        }
        this.campaignClosureService.updateCampaignClosureStatus(campaignClosureIds).subscribe(
            (responseStatus: number) => {
                if (responseStatus) {
                    this.search();
                    this.currentPage = 1;
                    this.isLoading = false;
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        this.showCloseCampaignPopup = false;
        this.showFinishValidatePopup = false;
    }

    private setStatusToChange() {
        this.statusToChange = this.hasApprovedAndPendingCountry()
            ? ( this.conditions.selectedCampaignClosureStatus === campaignClosureStatus.validating ? statusToChanges.finish : statusToChanges.close )
            : statusToChanges.close;
    }

    private setCloseCampaignPopup() {
        this.showCloseCampaignPopup = true;
        this.closeConfirmationPopupConfiguration.title = "Close Campaign";
        this.closeConfirmationPopupConfiguration.message = `Are you sure you'd like to close the selected campaigns?`;
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.closeConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.closeConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    private setFinishValidationPopup() {
        this.showFinishValidatePopup = true;
        this.finishValidateConfirmationPopupConfiguration.title = "Finish validation";
        this.finishValidateConfirmationPopupConfiguration.message = `Are you sure you'd like to finish validation and pend the selected campaigns for merchant's payment?`;
        this.finishValidateConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.finishValidateConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.finishValidateConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.finishValidateConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }
}
