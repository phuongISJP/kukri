export class EngagementSummaryReport {

    public views: number;
    public sales: number;
    public clicks: number;

    constructor( views: number = 0, sales: number = 0, clicks: number = 0 ) {
        this.views = views;
        this.sales = sales;
        this.clicks = clicks;
    }   
}