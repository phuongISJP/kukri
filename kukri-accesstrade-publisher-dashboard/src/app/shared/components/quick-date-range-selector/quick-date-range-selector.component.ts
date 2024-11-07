import {
    AfterViewInit, ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnDestroy,
    OnInit,
    Output
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {
    QuickDateRangeMobileDialogComponent
} from './quick-date-range-mobile-dialog/quick-date-range-mobile-dialog.component';
import { Item } from '../../models';
import { dateRangeLabels } from '../../constants';
import { DeviceService } from '../../services';
import { Subscription } from 'rxjs/Subscription';
import { DropdownPosition } from "@ng-select/ng-select";

@Component( {
    selector: 'quick-date-range-selector',
    templateUrl: './quick-date-range-selector.component.html',
    styleUrls: ['./quick-date-range-selector.component.scss']
} )
export class QuickDateRangeSelectorComponent implements OnInit, AfterViewInit, OnDestroy {
    @Input() rangeLabels: string[] = [
        dateRangeLabels.THIS_MONTH,
        dateRangeLabels.LAST_MONTH,
    ];
    @Input() elementId = '';
    @Input() customClass = '';
    @Input() initPeriod: string;
    @Input() mobilePopupHeight = '300px';
    @Input() dropdownPosition: DropdownPosition = 'auto';
    @Output() periodChange: EventEmitter<string | number> = new EventEmitter<string | number>();
    selectList: Item[] = [];
    isMobile: boolean;
    isMobileSubscription: Subscription;

    constructor(
        private dialog: MatDialog,
        private deviceService: DeviceService,
        private cdr: ChangeDetectorRef,
    ) {

    }

    ngOnInit(): void {
        this.initRangeList();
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

    openMobileDateRangeSelector() {
        this.cdr.detectChanges();
        const data = {
            items: this.selectList,
            selectedItem: this.selectList.find( item => item.value === this.initPeriod ),
        };
        const config = {
            data,
            width: '100%',
            maxWidth: '100%',
            height: this.mobilePopupHeight,
            position: {
                bottom: '0px',
            },
            panelClass: 'quick-date-range-mobile-dialog',
        };
        const dialogRef = this.dialog.open( QuickDateRangeMobileDialogComponent, config );
        dialogRef.afterClosed().subscribe( period => {
            if ( period ) {
                this.periodChange.emit( period );
            }
        } );
    }

    onSelect( $event: any ) {
        this.periodChange.emit( $event.value );
    }

    private initRangeList() {
        this.selectList = this.rangeLabels.map( label => {
            return new Item( label, label );
        } );
        if ( !this.rangeLabels.includes( this.initPeriod ) ) {
            this.initPeriod = this.rangeLabels[0];
        }
    }

}
