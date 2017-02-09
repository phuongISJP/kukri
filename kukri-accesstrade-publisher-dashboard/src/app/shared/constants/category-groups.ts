import { Item } from '../models/item.model';
import { ItemGroup } from '../models/item.model';

export const websiteCategoryLimit: number = 2;

export const categoryGroups: ItemGroup[] = [
    {
        value: 1,
        name: "E-COMMERCE",
        items: [
            { value: 2, name: "Accessories" },
            { value: 3, name: "Beauty&Health" },
            { value: 4, name: "Books/Media" },
            { value: 5, name: "Clothing/Apparel" },
            { value: 6, name: "Computer&Electronics" },
            { value: 7, name: "Department Stores/Malls" },
            { value: 8, name: "Home&Garden" },
            { value: 9, name: "Sports&Fitness" },
            { value: 10, name: "Toys" }
        ]
    },
    {
        value: 11,
        name: "FINANCIAL SERVICES",
        items: [
            { value: 12, name: "Insurance" },
            { value: 13, name: "Loan" },
            { value: 14, name: "Credit Card" },
            { value: 15, name: "Trading" }
        ]
    },
    {
        value: 16,
        name: "EDUCATION",
        items: []
    },
    {
        value: 17,
        name: "ENTERTAINMENT",
        items: []
    },
    {
        value: 16,
        name: "EDUCATION",
        items: []
    },
    {
        value: 18,
        name: "GAMES",
        items: [
            { value: 19, name: "Mobile" },
            { value: 20, name: "iOS" },
            { value: 21, name: "Androvalue" },
            { value: 22, name: "others" },
            { value: 23, name: "Desktop" }
        ]
    },
    {
        value: 24,
        name: "ONLINE SERVICES",
        items: []
    },
    {
        value: 25,
        name: "TRAVEL and LEISURE",
        items: []
    },
    {
        value: 26,
        name: "TELECOMMUNICATIONS",
        items: []
    },
    {
        value: 27,
        name: "AUTOMOTIVE",
        items: []
    }
];

export const hasCategoryChildren: boolean = true;