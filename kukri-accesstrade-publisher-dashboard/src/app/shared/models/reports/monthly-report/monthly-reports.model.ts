import { MonthlyReport } from './monthly-report.model';
import { BaseReport } from '../base-report.model';

export class MonthlyReports {
    
    public report: MonthlyReport[] = [];
    public comparisonReport: MonthlyReport[] = [];
    public changeAmount: BaseReport[] = [];
    public changeRate: BaseReport[] = [];
}