import { AfterViewChecked, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {
    AlertService,
    BonusService,
    BonusSettingConditions,
    BonusSettingData,
    BonusSettingDetails,
    bonusSettingStatus,
    BonusStatus,
    bonusType,
    CountryService,
    dailyReportMaxDays,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    Permissions,
    PermissionService,
    SharedFunctions,
    StaffAccountService,
    bonusPermissions
} from '../../../shared';
import { FormControl, FormGroup } from '@angular/forms';
import { BaseBonusComponent } from '../base-bonus.component';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { AddBonusSettingDetailsComponent } from './add-bonus-setting-details/add-bonus-setting-details.component';
import { CreateBonusSettingComponent } from './create-bonus-setting/create-bonus-setting.component';
import { BonusDetailsComponent } from './bonus-details/bonus-details.component';
import {forkJoin} from 'rxjs';

@Component( {
    selector: 'app-bonus-setting',
    templateUrl: './bonus-setting.component.html',
    styleUrls: ['./bonus-setting.component.scss']
} )
export class BonusSettingComponent extends BaseBonusComponent<BonusSettingConditions> implements OnInit, AfterViewChecked {
    isNoData = false;
    totalItems = 0;
    fromItem = 1;
    toItem = 10;
    pageSize = 10;
    bonusSettingPages: BonusSettingData[][] = [];
    currentPageData: BonusSettingData[] = [];
    statuses: BonusStatus[] = [
        {
            name: bonusSettingStatus.activeText,
            value: bonusSettingStatus.active,
            checked: true
        },
        {
            name: bonusSettingStatus.deactiveText,
            value: bonusSettingStatus.deactive,
            checked: true
        }
    ];

    selectedStatuses: string[] = [];
    isFixedBonus = false;

    filterForm: FormGroup;
    bonusSettingData: BonusSettingData[] = [];
    ACTIVE = bonusSettingStatus.active;
    DEACTIVE = bonusSettingStatus.deactive;
    hasPermission: boolean = false;
    hasViewBonusPermission: boolean = false;
    hasUpsertBonusPermission: boolean = false;
    hasDeleteBonusPermission: boolean = false;
    errorMessage: string = '';

    constructor(
        protected bonusService: BonusService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected localizationService: LocalizationService,
        protected momentService: MomentService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        public dialog: MatDialog,
        protected alertService: AlertService,
        protected fn: SharedFunctions,
        protected cdr: ChangeDetectorRef
    ) {
        super( bonusService,
            fileService,
            countryService,
            localizationService,
            momentService,
            permissionService,
            staffAccountService,
            dateRangePickerService );
    }

    ngOnInit() {
        forkJoin([this.permissionService.hasPermission( Permissions.viewBonus ),
                  this.permissionService.hasPermission( Permissions.upsertBonus ),
                  this.permissionService.hasPermission( Permissions.deleteBonus )
              ]).subscribe(([hasViewBonusPermission, hasUpsertBonusPermission, hasDeleteBonusPermission]) =>{
                  this.hasViewBonusPermission = hasViewBonusPermission;
                  this.hasUpsertBonusPermission = hasUpsertBonusPermission;
                  this.hasDeleteBonusPermission = hasDeleteBonusPermission;
                  if (this.hasViewBonusPermission || this.hasUpsertBonusPermission || this.hasDeleteBonusPermission){
                      this.hasPermission = true;
                      this.initForm();
                      this.initStatuses();
                      this.initConditions();
                      this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays );
                  } else {
                      this.errorMessage = bonusPermissions.noPermission;
                      this.hasPermission = false;
                  }
              }, error => {
                  this.errorMessage = error.error.errorMessage;
              });
    }

    ngAfterViewChecked() {
        this.cdr.detectChanges();
    }

    initConditions(): void {
        const fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        const toDate: string = this.momentService.getDateToday();
        this.conditions = new BonusSettingConditions( fromDate, toDate );
    }

    initStatuses() {
        this.selectedStatuses = this.statuses.filter( ( status: any ) => status.checked ).map( ( status: any ) => status.value );
        this.filterForm.get( 'statuses' ).setValue( this.selectedStatuses );
    }

    onDateRangeSelected( momentRange: any ): void {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    handleSearch() {
        this.isFixedBonus = this.filterForm.value.bonusType === bonusType.fixed;
        this.conditions.bonusType = this.filterForm.value.bonusType;
        this.conditions.campaignId = this.filterForm.value.campaignId;
        this.conditions.siteIds = this.fn.transformTextToNumberList( this.filterForm.value.siteIds );
        this.conditions.bonusSettingId = this.filterForm.value.bonusSettingId;
        this.conditions.statuses = this.selectedStatuses;
        this.getBonusSettingData();
    }

    getBonusSettingData() {
        this.isLoading = true;
        this.bonusService.getBonusSettingData( this.conditions ).subscribe( {
            next: ( response: BonusSettingData[] ) => {
                this.totalItems = response.length;
                this.isNoData = response.length == 0;
                this.bonusSettingPages = this.fn.splitArrayIntoChunks( response, this.pageSize );
                if ( this.bonusSettingPages.length > 0 ) {
                    this.currentPageData = this.bonusSettingPages[0];
                    this.fromItem = 1;
                    this.toItem = this.pageSize;
                } else {
                    this.currentPageData = [];
                }
                this.isNoData = this.bonusSettingData.length === 0;
                this.isLoading = false;
                this.isFailed = false;
                this.cdr.detectChanges();
            },
            error: ( error: any ) => {
                this.isFailed = true;
                this.isLoading = false;
                this.alertService.showError( error.error.errorMessage );
            }
        } );
    }

    handleCheck( $event: MatCheckboxChange ) {
        if ( $event.checked ) {
            this.selectedStatuses.push( $event.source.value );
        } else {
            this.selectedStatuses = this.selectedStatuses.filter( ( status: any ) => status !== $event.source.value );
        }
        this.filterForm.get( 'statuses' ).setValue( this.selectedStatuses );
    }

    handleAddBonusSetting( bonusSettingId: number, campaignName: string ) {
        this.bonusService.getBonusSettingDetails( bonusSettingId ).subscribe( {
            next: ( response: BonusSettingDetails ) => {
                this.isLoading = false;
                response.campaignName = campaignName;
                response.bonusSettingId = bonusSettingId;
                this.openAddBonusSettingDetails( response );
            },
            error: ( error: any ) => {
                this.isLoading = false;
                this.alertService.showError( error.error.errorMessage );
            }
        } );
    }

    pageChanged( $event: any ) {
        this.currentPageData = this.bonusSettingPages[$event.currentPage - 1];
        this.fromItem = this.pageSize * ($event.currentPage - 1) + 1;
        this.toItem = this.pageSize * $event.currentPage;
        if ( this.toItem > this.totalItems ) {
            this.toItem = this.totalItems;
        }
    }

    handleCreate() {
        const dialogRef = this.dialog.open( CreateBonusSettingComponent, {
            autoFocus: false,
            width: '920px',
            panelClass: 'flexible-screen-dialog',
            data: null,
            disableClose: true,
            maxHeight: '95vh',
        } );
        dialogRef.afterClosed().subscribe( ( result ) => {
            if ( result ) {
                this.openBonusSettingDetails(result);
                this.conditions.campaignId = result.campaignId;
                this.conditions.bonusType = result.bonusType || bonusType.conversion;
                this.getBonusSettingData();
            }
        } );
    }

    openBonusSettingDetails( bonusSettingDetails: BonusSettingDetails ) {
        this.dialog.open( BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: bonusSettingDetails,
            disableClose: true
        } ).afterClosed().subscribe( ( result ) => {
            if ( result  ) {
                this.conditions.campaignId = bonusSettingDetails.campaignId;
                this.conditions.bonusType = bonusSettingDetails.bonusType;
                this.getBonusSettingData();
            }
        } );
    }

    openAddBonusSettingDetails( bonusSettingDetails: BonusSettingDetails ) {
        this.dialog.open( AddBonusSettingDetailsComponent, {
            autoFocus: false,
            width: '920px',
            panelClass: 'flexible-screen-dialog',
            data: bonusSettingDetails,
            disableClose: true
        } );
    }

    getBonusSettingDataDetails( bonusSettingId: number, campaignName: string ) {
        this.isLoading = true;
        this.bonusService.getBonusSettingDetails( bonusSettingId ).subscribe( {
            next: ( response: BonusSettingDetails ) => {
                this.isLoading = false;
                response.campaignName = campaignName;
                response.bonusSettingId = bonusSettingId;
                this.openBonusSettingDetails( response );
            },
            error: ( error: any ) => {
                this.isLoading = false;
                this.alertService.showError( error.error.errorMessage );
            }
        } );
    }

    private initForm() {
        this.filterForm = new FormGroup( {
            period: new FormControl( '' ),
            bonusType: new FormControl( this.bonusTypes[0].value ),
            bonusSettingId: new FormControl( null ),
            statuses: new FormControl( [] ),
            campaignId: new FormControl( null ),
            siteIds: new FormControl( null ),
        } );
    }
}
