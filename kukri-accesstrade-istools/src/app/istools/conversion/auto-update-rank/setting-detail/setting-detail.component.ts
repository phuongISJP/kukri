import {Component, Inject, OnInit} from '@angular/core';
import {
    AutoUpdateConversionRankSettingDetails, calculationType, conversionStatus,
    conversionUpdateRankSettingTableHeader,
    EXCLUDE_PUBLISHER_IDS_PATH, MomentService, statuses,
    TARGET_PUBLISHER_IDS_PATH
} from '../../../../shared';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {Router} from '@angular/router';
import * as moment from 'moment';

@Component({
    selector: 'app-setting-detail',
    templateUrl: './setting-detail.component.html',
    styleUrls: ['./setting-detail.component.scss'],
})
export class SettingDetailComponent implements OnInit {

    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
    ];

    ACTIVE = 'Active';
    protected readonly EXCLUDE_PUBLISHER_IDS_PATH = EXCLUDE_PUBLISHER_IDS_PATH;
    protected readonly TARGET_PUBLISHER_IDS_PATH = TARGET_PUBLISHER_IDS_PATH;

    constructor(
        private dialogRef: MatDialogRef<SettingDetailComponent>,
        private router: Router,
        protected momentService: MomentService,
        @Inject(MAT_DIALOG_DATA) public rankSettingDetail: AutoUpdateConversionRankSettingDetails
    ) {
    }

    ngOnInit(): void {

    }

    closePopup() {
        this.dialogRef.close(false);
    }

    calculate() {

    }

    navigation(path: string) {
        const url = this.router.serializeUrl(
            this.router.createUrlTree([`istools/conversion/auto-update-rank/${path}/${this.rankSettingDetail.id}`])
        );
        window.open('#' + url, '_blank');
    }

    get campaignIds() {
        const campaignIds = this.rankSettingDetail.campaignIds;
        return campaignIds && campaignIds.join(', ');
    }

    get conversionDate() {
        const fromDate = this.momentService.formatDate(moment(this.rankSettingDetail.fromDate, moment.defaultFormat));
        const toDate = this.momentService.formatDate(moment(this.rankSettingDetail.toDate, moment.defaultFormat));
        return `${fromDate} - ${toDate}`;
    }

    get resultIds() {
        const resultIds = this.rankSettingDetail.resultIds;
        return resultIds && resultIds.join(', ');
    }

    get conversionStatus() {
        const conversionStatuses = this.rankSettingDetail.conversionStatuses.map(
            status => status.charAt(0) + status.slice(1).toLowerCase());
        return conversionStatuses.join(', ');
    }

    get fromDate() {
        return this.momentService.formatDate(moment(this.rankSettingDetail.fromDate, moment.defaultFormat));
    }
    get toDate() {
        return this.momentService.formatDate(moment(this.rankSettingDetail.toDate, moment.defaultFormat));
    }

    get status() {
        return this.rankSettingDetail.status ? statuses.ACTIVE_LABEL : statuses.DEACTIVE_LABEL;
    }

    get calculationType() {
        if (this.rankSettingDetail.calculationType === calculationType.NUMBER_OF_CONVERSIONS) {
            return calculationType.NUMBER_OF_CONVERSIONS_LABEL;
        }
        if (this.rankSettingDetail.calculationType === calculationType.TOTAL_COMMISSION) {
            return calculationType.TOTAL_COMMISSION_LABEL;
        }
        if (this.rankSettingDetail.calculationType === calculationType.PUBLISHER_COMMISSION) {
            return calculationType.PUBLISHER_COMMISSION_LABEL;
        }
    }
}
