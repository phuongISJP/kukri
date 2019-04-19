import { SiteReportItem } from "./site-report-item.model";

export class SiteReport {

    public reportItems: SiteReportItem[];
    public summary: SiteReportItem;
    public currency: string;
}