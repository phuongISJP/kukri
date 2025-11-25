import { ClickParameter } from './conversion-report.model';

export class ConversionProduct {
    public categoryId?: string;
    public productId?: string;
    public quantity?: number;
    public unitPrice?: number;
    public reward?: number;
    public verificationId?: string;
    public transactionAmount?: number;
    public productName?: string;
    public productCategoryLevel1?: string;
    public productCategoryLevel2?: string;
    public productCategoryLevel3?: string;
    public storeName?: string;
    public productUrl?: string;

    public clickTime?: string;
    public conversionTime?: string;
    public confirmationTime?: string;

    public status?: string;

    public ipAddress?: string;
    public country?: string;
    public city?: string;
    public userAgent?: string;
    public deviceType?: string;
    public deviceBrand?: string;
    public browser?: string;

    public brandName?: string;

    public referralDomain?: string;
    public referralUrl?: string;

    public utmSubId?: ClickParameter[];
    public targetSubId?: ClickParameter[];
    public optSubId?: ClickParameter[];
    public customSubId?: ClickParameter[];

    public clickUserAgent?: string;
    public clickedAffiliationLink?: string;

    public id?: string;
}