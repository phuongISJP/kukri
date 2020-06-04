import { RefereeReport } from "./referee-report.model";

export class RefereeReportDetails {
    public refereeReportItems: RefereeReport[];
    public totalClicksCount: number;
    public totalConversionsCount: number;
    public totalReward: number;

    constructor( refereeReportItems: RefereeReport[], totalClicksCount: number, totalConversionsCount: number, totalReward: number ) {
        this.refereeReportItems = refereeReportItems;
        this.totalClicksCount = totalClicksCount;
        this.totalConversionsCount = totalConversionsCount;
        this.totalReward = totalReward;
    }
}