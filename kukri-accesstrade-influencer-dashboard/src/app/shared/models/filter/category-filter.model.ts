export class CategoryFilter {
    id: number;
    categoryName: string;
    checked: boolean;

    constructor(id: number, categoryName: string, checked: boolean) {
        this.id = id;
        this.categoryName = categoryName;
        this.checked = checked;
    }
}

export class FilterRequest {
    brand: string;
    categories: string;
    minPrice: number;
    maxPrice: number;
    
    constructor( brand: string, categories: string, minPrice: number, maxPrice: number ) {
        this.brand = brand;
        this.categories = categories;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
    }
}

export const ALL: string = "All";

export const MAX_PRICE_DEFAULT = 5000;