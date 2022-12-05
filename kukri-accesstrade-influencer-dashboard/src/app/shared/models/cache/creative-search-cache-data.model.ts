import {Brand, CreativeSummary } from "src/app";

export class CreativeSearchCacheData {
    creativeSummaries: CreativeSummary[];
    brands: Map<string, string>;

    constructor(creativeSummaries: CreativeSummary[], brands: Map<string, string>) {
        this.creativeSummaries = creativeSummaries;
        this.brands = brands;
    }
}