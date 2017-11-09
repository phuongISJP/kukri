import { CustomReport } from './custom-report.model';
import { BaseReport } from '../base-report.model';

export class CustomReports {
    
    public report: CustomReport[] = [];
    public comparisonReport: CustomReport[] = [];
    public changeAmount: BaseReport[] = [];
    public changeRate: BaseReport[] = [];
}