export class CampaignSearchCondition {
    keyword: string;
    campaignCategories: string;
    campaignTypes: string;
    countries: string;

    constructor( keyword: string = '', campaignCategories: string = '', campaignTypes: string = '', countries: string = '' ) {
        this.keyword = keyword;
        this.campaignCategories = campaignCategories;
        this.campaignTypes = campaignTypes;
        this.countries = countries;
    }
}