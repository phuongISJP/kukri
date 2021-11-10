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
    restrictionTypes,
    defaultRestrictionType,
    siteRestrictionType,
    campaignIdsStates,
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
import { Observable, forkJoin } from "rxjs";
import { ItemValuesPipe } from 'src/app/shared/pipes/common/item-values.pipe';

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
    campaignClosures: CampaignClosure[] = [new CampaignClosure( 1, 'May 2021', '2021-11-01 10:00:00', 1, 'A' ),
    new CampaignClosure( 2, 'May 2021', '2021-11-01 10:00:00', 2, 'B' ),
    new CampaignClosure( 3, 'May 2021', '2021-11-01 10:00:00', 3, 'C' ),
    new CampaignClosure( 4, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 5, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 6, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 7, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 8, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 9, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 10, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 11, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 12, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 13, 'May 2021', '2021-11-01 10:00:00', 4, 'D' ),
    new CampaignClosure( 14, 'May 2021', '2021-11-01 10:00:00', 4, 'D' )];
    currencyCode: string = 'IDR';
    campaignClosureSummary: CampaignClosureSummary = new CampaignClosureSummary();
    currentPageSize: number = 10;
    currentPage: number = 1;
    firstText: string = 'First';
    lastText: string = 'Last';
    currentPageData: CampaignClosure[] = this.campaignClosures.slice( 0, 10 );
    totalItems: number = this.campaignClosures.length;
    tablePageSizes = tablePageSizes;
    statusToChange: string;
    showCloseCampaignPopup = false;
    showFinishValidatePopup = false;
    closeConfirmationPopupConfiguration = new PopupConfiguration();
    finishValidateConfirmationPopupConfiguration = new PopupConfiguration();
    checkList: boolean[] = [];
    isAllChecked: boolean = false;

    constructor(
        private countryService: CountryService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private campaignService: CampaignService ) { }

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
        this.currentPageData.forEach(() => this.checkList.push( false ) );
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

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.setPage( 1 );
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    }

    setCurrentPageData() {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = null;
        this.currentPageData = this.campaignClosures.slice( endPoint - this.currentPageSize, endPoint );
    }

    pageChanged( event: any ): void {
        this.setPage( event.currentPage );
        this.initCheckList();
        this.isAllChecked = false;
    }

    doNext = () => {
        this.totalItems = this.campaignClosures.length;
        this.setPage( 1 );
    }

    search() {
        this.setStatusToChange();
        this.setCurrentPageData();
        this.initCheckList();
        this.selectedCampaignClosureStatus = this.conditions.selectedCampaignClosureStatus;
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
