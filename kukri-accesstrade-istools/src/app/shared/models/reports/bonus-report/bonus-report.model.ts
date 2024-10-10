import { BaseReport } from '../base-report.model';
import {Country, Item} from '../../common';

export class BonusReportItem extends BaseReport {
    public id: number;
    public status: string;
    public siteId: number;
    public campaignId: number;
    public campaignName: string;
    public confirmationTime: Date;
    public atBonus: number;
    public atBonusInUsd: number;
    public publisherBonus: number;
    public publisherBonusInUsd: number;
    public merchantAgentBonus: number;
    public merchantAgentBonusInUsd: number;
    public publisherAgentBonus: number;
    public publisherAgentBonusInUsd: number;
    public siteName: string;
    public bonusSettingId: number;
    public parameters: Item[] = [];
    public createdOn: Date;
    public createdBy: string;
    public conversionTime: Date;
}

    export class BonusProps {
    public conversionStatuses: any[];
    public showFilterStatus: boolean;
    public selectedStatusLabels: string[];
    public getConditions: () => any;
    public countries: Country[];
    public selectedCountryCode: string;
    public zoneId: string;
}

export class BonusReportResponse {
    public reports: BonusReportItem[];
    public totalCount: number;
}

export class BonusMappingDetails {
    sequenceNumber: number;
    bonusId: number;
    conversionId: number;
}