import { CreativeDetails, ProductDetails } from "src/app";

export class SearchCacheData {
    searchedKeyword: string;
    products: ProductDetails[];
    creatives: CreativeDetails[];
    searchCount: number;
    startIndex: number;

    constructor(searchedKeyword: string, products: ProductDetails[], creatives: CreativeDetails[],
        searchCount: number, startIndex: number) {
        this.searchedKeyword = searchedKeyword;
        this.products = products;
        this.creatives = creatives;
        this.searchCount = searchCount;
        this.startIndex = startIndex;
    }
}