import {BaseReport} from '../base-report.model';
import {Checkbox, Item} from '../../common';
import {BonusReportConditions} from './bonus-report-conditions.model';
import {Report} from '../report.model';
import {ConversionReportItem} from '../conversion-report';
import {MatCheckboxChange} from '@angular/material/checkbox';
import {FormGroup} from '@angular/forms';

export class BonusReportItem extends BaseReport {
    public id: number;
    public status: string;
    public campaignId: number;
    public campaignName: string;
    public confirmationTime: Date;
    public at_bonus: number;
    public at_bonus_in_usd: number;
    public publisher_bonus: number;
    public publisher_bonus_in_usd: number;
    public merchant_agent_bonus: number;
    public merchant_agent_bonus_in_usd: number;
    public publisher_agent_bonus: number;
    public publisher_agent_bonus_in_usd: number;
    public siteId: number;
    public siteName: string;
    public bonus_setting_id: number;
    public parameters: Item[] = [];
    public created_on: Date;
    public created_by: string;
}


export class BonusProps {
    public firstText: string;
    public lastText: string;
    public totalItems: number;
    public currentPageSize: number;
    public currentPageData: BonusReportItem[];
    public currentPage: number;
    public exportBonusReport: (fileType: string) => void;
    public toggleBonusStatus: (item: BonusReportItem, event: MatCheckboxChange) => void;
    public conversionStatuses: any[];
    public conditions: BonusReportConditions;
    public selectedStatuses: Checkbox[];
    public searchBonusConfig: FormGroup;
    public reportItems: BonusReportItem[];
}

export class BonusReport extends Report<BonusReportItem> {
}

export class BonusReportDownloadConfirmMessage {
    message: string;
    title: string;
    status: string;
}

export const BonusReportMessages = {
    downloadConfirmMessage: new BonusReportDownloadConfirmMessage()

};
