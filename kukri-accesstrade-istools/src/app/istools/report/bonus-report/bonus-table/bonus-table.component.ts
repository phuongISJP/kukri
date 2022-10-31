import {Component, Input, OnInit} from '@angular/core';
import {BonusMappingModalComponent, BonusProps, BonusReportItem, Checkbox, LocalizationService, MomentService} from '../../../../shared';
import {MatCheckboxChange} from '@angular/material/checkbox';
import {MatDialog} from '@angular/material';
import * as moment from 'moment';

@Component({
    selector: 'bonus-table',
    templateUrl: './bonus-table.component.html',
    styleUrls: ['../bonus-report.component.scss']
})
export class BonusTableComponent implements OnInit {
    @Input() hasMapping: boolean = false;
    @Input() isFixedBonus = false;
    @Input() bonusProps: BonusProps;
    selectedItems: BonusReportItem[] = [];
    pageSizes: number[] = [10, 20, 50, 100];
    selectedPageSize: number = 10;

    constructor(
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        public dialog: MatDialog
    ) {
    }

    ngOnInit() {

    }

    toggleCheckbox = (item, event: MatCheckboxChange): void => {
        if (event.checked) {
            this.selectedItems.push(item);
        } else {
            const index = this.selectedItems.indexOf(item);
            if (index >= 0) {
                this.selectedItems.splice(index, 1);
            }
        }
    };

    selectAll(event: MatCheckboxChange): void {
        if (event.checked) {
            this.bonusProps.currentPageData.forEach(row => {
                if (!this.exists(row)) {
                    this.selectedItems.push(row);
                }
            });
        } else {
            this.selectedItems.length = 0;
        }
    };

    formatToLongDate = (date: Date): string => {
        return this.momentService.formatDate(moment(date, moment.defaultFormat), this.momentService.slashDateTimeFormat);
    };

    allChecked = (): boolean => this.selectedItems.length > 0 && this.selectedItems.length === this.bonusProps.currentPageData.length;
    isIndeterminate = (): boolean => this.selectedItems.length > 0 && !this.allChecked();
    exists = (item: BonusReportItem): boolean => this.selectedItems.indexOf(item) > -1;
    openMappingDialog = (): void => {
        const dialogRef = this.dialog.open(BonusMappingModalComponent, {
            width: '800px',
            maxWidth: '90%'
        });
        dialogRef.afterClosed().subscribe(result => {
            console.log('The dialog was closed');
        });
    };

    transformTextToTitleCase = (text: string): string => {
        return text.charAt(0).toUpperCase() + text.substr(1).toLowerCase();
    };

    onSelectStatus(item: Checkbox) {
        //TODO implement this
    }

    handleMultiApprove() {
        return;
    }

    handleMultiReject() {
        return;
    }
}