export class ProductSort {

    keyword: string;
    brand: string;
    campaignCategoryType: string;
    sortBy: string;
    sortType: string;

    constructor( keyword: string, brand: string, campaignCategoryType: string, sortBy: string, sortType: string ) {
      this.keyword = keyword;
      this.brand = brand;
      this.campaignCategoryType = campaignCategoryType;
      this.sortBy = sortBy;
      this.sortType = sortType;
    }
}