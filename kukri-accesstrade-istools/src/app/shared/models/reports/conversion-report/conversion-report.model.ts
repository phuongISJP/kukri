import { Item } from '../../common';
import { ConversionProduct } from './conversion-product.model';

export class ConversionReport {

    public conversionId: number;
    public status: string;
    public transactionId: string;
    public clickTime: Date;
    public conversionTime: Date;
    public confirmationTime: Date;
    public transactionAmount: number;
    public discountAmount: number;
    public rewardType: string;
    public reward: number;
    public atCommission: number;
    public merchantAgentCommission: number;
    public publisherAgentCommission: number;
    public totalCommission: number;
    public campaignId: number;
    public campaignName: string;
    public resultId: number;
    public resultName: string;
    public productId: string;
    public productCategoryId: string;
    public siteId: number;
    public siteName: string;
    public rank: number;
    public creativeId: number;
    public creativeType: number;
    public creativeGroupId: number;
    public creativeGroupName: string;
    public creativeSize: string;
    public postbackStatus: string;
    public postbackErrorCount: number;
    public latestPostbackTime: Date;
    public deviceType: string;
    public pointbackId: string;
    public clickReferer: string;
    public clickUrl: string;
    public clickUserAgent: string;
    public parameters: Item[] = [];
}