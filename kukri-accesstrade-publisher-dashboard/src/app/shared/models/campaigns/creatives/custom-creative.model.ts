import { Item } from '../../common';

export class CustomCreative {
    id: number;
    name: string;
    landingUrl: string;
    imageUrl: string;
    anchorText: string;
    preview: string;
    affiliateLink: string;
    textLink: string;
    imageLink: string;
    subIds: Item[] = [];
    trackingTemplate: string;
    finalUrl: string;

    constructor( landingUrl: string = '', imageUrl: string = '', anchorText: string = '' ) {
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.anchorText = anchorText;
    }
}