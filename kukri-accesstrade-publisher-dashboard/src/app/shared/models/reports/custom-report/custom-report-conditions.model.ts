import { deviceType } from '../../../constants/reports';
import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';
import { periodBase } from '../../../constants/reports/report-conditions';

export class CustomReportConditions extends BaseDailyReportConditions {
    public selectedDeviceType: string;
    public selectedCreativeId: string;
    public selectedCreativeName: string;
    public selectedPeriodBase: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );

        this.selectedDeviceType = deviceType.all;
        this.selectedPeriodBase = periodBase.conversionDate;
    }
}