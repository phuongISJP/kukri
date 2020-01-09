import { ConversionReportItem,  } from '../conversion-report';
import { BaseReport } from '../base-report.model';

export class ConversionReport {

    public reportItems: ConversionReportItem[];
    public summary: BaseReport;
    public currency: string;
}