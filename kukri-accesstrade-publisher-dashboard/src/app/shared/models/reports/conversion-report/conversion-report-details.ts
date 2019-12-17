import { ConversionReport } from "./conversion-report.model";

export class ConversionReportDetails {
    public conversionReportItems: ConversionReport[];
    public totalReward: number;
    public totalConversionsCount: number;

    constructor( conversionReportItems: ConversionReport[], totalReward: number, totalConversionsCount: number ) {
        this.conversionReportItems = conversionReportItems;
        this.totalReward = totalReward;
        this.totalConversionsCount = totalConversionsCount;
    }
}