import { Category } from '../../common'

export class ProductCategory extends Category {
    subCategories: ProductCategory[];

    constructor() {
        super();
    }
}