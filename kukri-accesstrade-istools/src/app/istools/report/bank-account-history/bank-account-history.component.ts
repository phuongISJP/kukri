import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {
    AlertsService,
    BankAccountHistory,
    BankAccountHistoryConditions,
    BankAccountHistoryDetails,
    Country,
    DateRangePickerService,
    MomentService,
    Permissions,
    PermissionService
} from '../../../shared';
import { BankAccountService } from '../../../shared/services/bank-account';
import { MatDialog } from '@angular/material/dialog';
import {
    BankAccountHistoryDetailsModalComponent
} from './bank-account-history-details-modal/bank-account-history-details-modal.component';
import { of, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component( {
    selector: 'app-bank-account-history',
    templateUrl: './bank-account-history.component.html',
    styleUrls: ['./bank-account-history.component.scss']
} )
export class BankAccountHistoryComponent implements OnInit {

    constructor(
        private dateRangePickerService: DateRangePickerService,
        private momentService: MomentService,
        private bankAccountService: BankAccountService,
        private dialog: MatDialog,
        private alertsService: AlertsService,
        private permissionService: PermissionService,
        private cdr: ChangeDetectorRef
    ) {
    }
    isLoading = false;
    isFailed = false;
    currentPageData: BankAccountHistory[] = [];
    bankAccountHistories: BankAccountHistory[] = [];
    dateRangePicker: any;
    fromDate: string;
    toDate: string;
    conditions: BankAccountHistoryConditions;
    selectedCountryCode: string;
    countries: Country[] = [];
    itemGroups: BankAccountHistory[][] = [];
    pageSize = 10;
    totalPages = 0;
    totalItems = 0;
    fromItem = 1;
    toItem = 10;
    currentBankAccountHistoryDetails: BankAccountHistoryDetails;
    subscription: Subscription;
    hasPermission = false;

    ngOnInit() {
        this.initDateRangePicker();
        this.initConditions();
        this.getBankHistoryData();
    }

    getBankHistoryData() {
        this.isLoading = true;
        this.permissionService.hasPermission( Permissions.viewBankAccountHistory ).pipe(
            switchMap( ( permissions: boolean ) => {
                this.hasPermission = permissions;
                if ( this.hasPermission ) {
                    return this.bankAccountService.getBankAccountHistory( this.conditions );
                } else {
                    return of( [] );
                }
            } )
        ).subscribe( ( response: BankAccountHistory[] ) => {
                this.bankAccountHistories = response;
                this.totalItems = this.bankAccountHistories.length;
                if ( this.totalItems > 0 ) {
                    this.splitArrayIntoPages();
                }
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            ( err ) => {
                this.isLoading = false;
                this.alertsService.showError( err.error.errorMessage );
                this.cdr.detectChanges();
            } );
    }

    getBankAccountHistory() {
        this.isLoading = true;
        this.bankAccountService.getBankAccountHistory( this.conditions ).subscribe(
            ( res: BankAccountHistory[] ) => {
                this.bankAccountHistories = res;
                this.totalItems = this.bankAccountHistories.length;
                this.splitArrayIntoPages();
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            ( err ) => {
                this.isLoading = false;
                this.isFailed = true;
                this.cdr.detectChanges();
            } );
    }

    getBankAccountHistoryDetails( publisherId: number ) {
        this.isLoading = true;
        this.subscription = this.bankAccountService.getBankAccountHistoryDetails( publisherId ).subscribe({
            next: ( bankAccount: any ) => {
                this.currentBankAccountHistoryDetails = bankAccount;
                this.openDialog( this.currentBankAccountHistoryDetails );
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: ( err ) => {
                this.isFailed = true;
                this.alertsService.showError('Unable to load publisher bank account!');
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        });
    }

    initDateRangePicker( startDate?: string, endDate?: string ): void {
        const fromDate = startDate || this.momentService.getMomentDateDaysBefore( 29 );
        const toDate = endDate || this.momentService.getDateToday();
        this.dateRangePicker = this.dateRangePickerService.generateBankHistoryPeriodOptions( fromDate, toDate );
    }

    onDateRangeSelected( momentRange: any ): void {
        this.fromDate = this.momentService.formatDate( momentRange.start, this.momentService.defaultDateTimeFormat );
        this.toDate = this.momentService.formatDate( momentRange.end, this.momentService.defaultDateTimeFormat );
        this.conditions.fromDate = this.fromDate;
        this.conditions.toDate = this.toDate;
        this.initDateRangePicker( this.fromDate, this.toDate );
        this.getBankAccountHistory();
    }

    initConditions(): void {
        const fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        const toDate: string = this.momentService.getDateToday();
        this.conditions = new BankAccountHistoryConditions( fromDate, toDate );
    }

    private splitArrayIntoPages() {
        this.itemGroups = [];
        if ( this.bankAccountHistories && this.bankAccountHistories.length > 0 ) {
            this.bankAccountHistories.forEach( ( item, index ) => {
                const pageIndex = Math.floor( index / this.pageSize );
                if ( !this.itemGroups[pageIndex] ) {
                    this.itemGroups[pageIndex] = [];
                }
                this.itemGroups[pageIndex].push( item );
            } );
            this.currentPageData = this.itemGroups[0];
            this.totalPages = this.itemGroups.length;
            this.fromItem = 1;
            this.toItem = this.pageSize;
        }
    }

    openDialog( bankAccount: BankAccountHistoryDetails ) {
        this.dialog.open( BankAccountHistoryDetailsModalComponent, {
            width: '800px',
            maxHeight: '90vh',
            maxWidth: '90vw',
            data: bankAccount
        } );
    }

    pageChanged( $event: any ) {
        this.currentPageData = this.itemGroups[$event.currentPage - 1];
        this.fromItem = ( $event.currentPage - 1 ) * this.pageSize + 1;
        this.toItem = $event.currentPage * this.pageSize;
        if ( this.toItem > this.totalItems ) {
            this.toItem = this.totalItems;
        }
    }
}
