import { BaseReport } from '../base-report.model';

export class PublisherSiteReportItem extends BaseReport {

    public  siteId: number;
    public  siteName: string;
    public  siteType: string;
    public  siteCategory: string;
    public  siteUrl: string;
    public  status: string;
    public  publisherId: string;
    public  publisherName: string;
    public  publisherReferrerId: number;
    public  mediaSource: string;
}