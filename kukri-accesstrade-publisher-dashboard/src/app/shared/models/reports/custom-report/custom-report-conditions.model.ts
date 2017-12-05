import { deviceType } from '../../../constants/reports';
import { BaseDailyReportConditions } from '../base-daily-report-conditions.model';

export class CustomReportConditions extends BaseDailyReportConditions {
    public selectedDeviceType: string;
    public selectedCreativeId: string;
    public selectedCreativeName: string;
    selectedPeriodBase: string;

    constructor( fromDate: string, toDate: string ) {
        super( fromDate, toDate );

        this.selectedDeviceType = deviceType.all;
    }
}