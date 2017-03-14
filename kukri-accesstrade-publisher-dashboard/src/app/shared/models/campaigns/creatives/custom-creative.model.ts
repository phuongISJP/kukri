import { Item } from '../../common';

export class CustomCreative {
    id: number;
    name: string;
    imageUrl: string;
    preview: string;
    affiliateLink: string;
    textLink: string; 
    imageLink: string;
    subIds: Item[] = [];

    constructor() { }
}