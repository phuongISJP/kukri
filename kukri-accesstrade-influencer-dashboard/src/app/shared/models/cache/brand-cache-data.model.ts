import { Brand, CreativeDetails } from "src/app";

export class BrandCacheData {
    creatives: CreativeDetails[];
    brands: Brand[];

    constructor(creatives: CreativeDetails[], brands: Brand[]) {
        this.creatives = creatives;
        this.brands = brands;
    }
}