export class CampaignSearchCondition {
    keyword: string;
    campaignCategories: string;
    campaignTypes: string;
    campaignApplications: string;
    countries: string;

    constructor(keyword: string = '', campaignCategories: string = '',
            campaignTypes: string = '', campaignApplications: string = '',
            countries: string = '') {
        this.keyword = keyword;
        this.campaignCategories = campaignCategories;
        this.campaignTypes = campaignTypes;
        this.campaignApplications = campaignApplications;
        this.countries = countries;
    }
}