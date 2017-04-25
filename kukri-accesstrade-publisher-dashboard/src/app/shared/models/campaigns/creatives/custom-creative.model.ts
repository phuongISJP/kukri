import { Item } from '../../common';

export class CustomCreative {
    id: number;
    name: string;
    landingUrl: string;
    imageUrl: string;
    caption: string;
    preview: string;
    affiliateLink: string;
    textLink: string;
    imageLink: string;
    subIds: Item[] = [];

    constructor( landingUrl: string = '', imageUrl: string = '', caption: string = '' ) {
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.caption = caption;
    }
}