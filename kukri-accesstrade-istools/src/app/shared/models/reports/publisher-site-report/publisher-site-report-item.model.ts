import { BaseReport } from '../base-report.model';

export class PublisherSiteReportItem extends BaseReport {

    public  siteId: number;
    public  siteName: string;
    public  siteType: string;
    public  siteCategory: string;
    public  siteUrl: string;
    public  status: string;
    public  publisherId: number;
    public  publisherFirstName: string;
    public  publisherLastName: string;
    public  publisherName: string;
    public  publisherType: string;
    public  publisherReferrerId: number;
    public  mediaSource: string;
}