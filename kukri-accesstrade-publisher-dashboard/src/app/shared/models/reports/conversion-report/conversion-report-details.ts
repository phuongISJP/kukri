import { ConversionReport } from "./conversion-report.model";

export class ConversionReportDetails {
    public conversionReportItems: ConversionReport[];
    public totalReward: number;
    public totalConversionsCount: number;
    public isPostbackEnabled: boolean;

    constructor( conversionReportItems: ConversionReport[], totalReward: number, totalConversionsCount: number, isPostbackEnabled: boolean ) {
        this.conversionReportItems = conversionReportItems;
        this.totalReward = totalReward;
        this.totalConversionsCount = totalConversionsCount;
        this.isPostbackEnabled = isPostbackEnabled
    }
}