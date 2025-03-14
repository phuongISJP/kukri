import {
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnDestroy,
    OnInit,
    Output,
    ViewChild
} from '@angular/core';
import {
    CUSTOM_RANGE,
    dateRangeLabels,
    DateRangePickerService,
    DeviceService,
    MomentService,
    reportRangeLabels,
    SearchInvoiceEvent
} from '../../../shared';
import { MatDialog } from '@angular/material/dialog';
import { DropdownPosition } from '@ng-select/ng-select';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import {
    InvoiceSearchMobileDialogComponent
} from './invoice-search-mobile-dialog/invoice-search-mobile-dialog.component';
import { RadioButtonItem } from '../../../shared/models/common/radio-button-item.model';

@Component( {
    selector: 'app-invoice-search',
    templateUrl: './invoice-search.component.html',
    styleUrls: ['./invoice-search.component.scss']
} )
export class InvoiceSearchComponent implements OnInit, OnDestroy {
    @ViewChild('dateRangePickerInput', {static: true}) dateRangePickerInput: ElementRef;
    @Output() submitSearchCondition: EventEmitter<any> = new EventEmitter<any>();
    @Input() dropdownPosition: DropdownPosition = 'top';
    @Input() fromDate?: string;
    @Input() toDate?: string;
    invoiceNumber: string | number;
    invoiceSearchForm: UntypedFormGroup;
    isDisabledSearchButton = true;
    isMobile = false;
    isMobileSubscription: Subscription;
    selectedRange: RadioButtonItem = new RadioButtonItem( CUSTOM_RANGE, null, false );
    dateRangeValues = this.dateRangePickerService.reportRanges;
    dateRangePicker: any;

    get invoiceNumberControl() {
        return this.invoiceSearchForm.get( 'invoiceNumber' );
    }

    get fromDateControl() {
        return this.invoiceSearchForm.get( 'fromDate' );
    }

    get toDateControl() {
        return this.invoiceSearchForm.get( 'toDate' );
    }

    constructor(
        private readonly deviceService: DeviceService,
        private readonly dialog: MatDialog,
        private readonly dateRangePickerService: DateRangePickerService,
        private readonly momentService: MomentService
    ) {
    }

    ngOnInit(): void {
        this.initForm();
        this.initMonthRangePicker();
        this.deviceService.isMobile$.subscribe( isMobile => {
            this.isMobile = isMobile;
        } );
    }

    ngOnDestroy() {
        if ( this.isMobileSubscription ) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    initForm() {
        this.invoiceSearchForm = new UntypedFormGroup( {
            invoiceNumber: new UntypedFormControl( ''),
            fromDate: new UntypedFormControl( '' ),
            toDate: new UntypedFormControl( '' ),
        } );
    }

    initMonthRangePicker() {
        let fromDate = this.dateRangePickerService.reportRanges[dateRangeLabels.LAST_12_MONTHS][0];
        let toDate = this.dateRangePickerService.reportRanges[dateRangeLabels.LAST_12_MONTHS][1];
        if ( this.fromDate && this.toDate ) {
            fromDate = this.fromDate;
            toDate = this.toDate;
        }
        this.selectedRange = new RadioButtonItem( reportRangeLabels[0], { fromDate, toDate }, true);
        this.invoiceSearchForm.patchValue( { fromDate, toDate } );
        this.dateRangePicker = this.dateRangePickerService.generateInvoiceSearchDateRangePickerOptions(
            fromDate, toDate, 'single-calendar' );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.fromDate = this.momentService.formatMonth( momentRange.start );
        this.toDate = this.momentService.formatMonth( momentRange.end );
        this.fromDateControl.setValue( this.fromDate );
        this.toDateControl.setValue( this.toDate );
        const selectedRange = Object.keys( this.dateRangeValues ).find( key => {
            const from = this.momentService.formatMonth(this.dateRangeValues[key][0]);
            const to = this.momentService.formatMonth(this.dateRangeValues[key][1]);
            return from === this.fromDate && to === this.toDate;
        } );
        this.selectedRange.value = { fromDate: momentRange.start, toDate: momentRange.end };
        this.selectedRange.name = selectedRange || CUSTOM_RANGE;
        this.selectedRange.checked = true;
        this.invoiceSearchForm.markAsDirty();
        this.isDisabledSearchButton = false;
    }

    showDatePicker(dropdown?: any) {
        if ( this.isMobile ) {
            this.openMobileDatePicker();
        } else {
            setTimeout(() => {
                if (!dropdown.isOpen()) {
                    dropdown.open();
                }
            }, 0);
        }
    }

    preventDoubleClick(dropdown: any) {
        setTimeout(() => {
            if (!dropdown.isOpen()) {
                dropdown.close();
            }
        }, 0);
    }

    onInvoiceSearchKeyup(dropdown: any) {
        this.showDatePicker(dropdown);
        this.isDisabledSearchButton = false;
    }

    openMobileDatePicker() {
        const dialogConfig = {
            data: this.selectedRange,
            width: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            position: {
                bottom: '0px',
            },
            autoFocus: false,
            disableClose: true,
        };
        const dialogRef = this.dialog.open( InvoiceSearchMobileDialogComponent, dialogConfig );
        dialogRef.afterClosed().subscribe( (result: RadioButtonItem) => {
            if ( result ) {
                this.selectedRange = result;
                this.fromDateControl.setValue( result.value.fromDate );
                this.toDateControl.setValue( result.value.toDate );
                this.submitSearchData();
            }
        } );
    }

    submitSearchData() {
        if ( !this.isMobile ) {
            const invoiceSearchBlock = document.getElementById('invoice-drop-down');
            invoiceSearchBlock.classList.remove('show');
            this.isDisabledSearchButton = true;
        }
        const searchCondition = new SearchInvoiceEvent(
            this.invoiceNumberControl.value,
            this.momentService.formatMonth(this.selectedRange.value.fromDate),
            this.momentService.formatMonth(this.selectedRange.value.toDate)
        );
        this.submitSearchCondition.emit( searchCondition );
    }
}
