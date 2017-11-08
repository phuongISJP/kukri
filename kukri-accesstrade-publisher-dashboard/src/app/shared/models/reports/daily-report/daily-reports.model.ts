import { DailyReport } from './daily-report.model';
import { BaseReport } from '../base-report.model';

export class DailyReports {
    
    public report: DailyReport[] = [];
    public comparisonReport: DailyReport[] = [];
    public changeAmount: BaseReport[] = [];
    public changeRate: BaseReport[] = [];
}