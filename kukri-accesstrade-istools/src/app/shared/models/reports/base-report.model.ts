import { StaffBaseReport } from '../reports/staff-base-report.model';

export class BaseReport extends StaffBaseReport {

    public impressions: number;
    public clicks: number;
    public clickThroughRate: number;
    public conversions: number;
    public conversionRate: number;
    public transactionAmount: number;
    public reward: number;
    public transactionItems: number;
}