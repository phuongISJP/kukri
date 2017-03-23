import { Banner } from './banner.model';

export class BannerGroup {
    id: number;
    name: string;
    imageUrl: string;
    description: string;
    creatives: Banner[];

    constructor() { }
}