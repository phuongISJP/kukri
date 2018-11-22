import { BaseReport } from '../base-report.model';

export class PublisherSiteReportItem extends BaseReport {

    public siteId: string;
    public siteName: string;
    public campaignStatus: string;
    public publisherId: string;
    public publisherName: string;
}