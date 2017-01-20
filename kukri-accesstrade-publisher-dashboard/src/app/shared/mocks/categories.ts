import { Category } from '../models/category.model';
import { CategoryGroup } from '../models/category.model';

export const CATEGORIES: CategoryGroup[] = [
    {
        key: "EC",
        value: [
            { id: 1, name: "Reward" },
            { id: 2, name: "Price Comparison" }
        ]
    },
    {
        key: "Finance",
        value: [
            { id: 3, name: "Bank" },
            { id: 4, name: "Stock" }
        ]
    }
];
