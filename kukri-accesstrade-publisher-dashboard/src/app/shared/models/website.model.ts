import { websiteTypes } from '../constants';
import { ItemGroup } from './item.model';

export class Website {

    public id: number;
    public name: string = '';
    public url: string = '';
    public status?: string;
    public siteType?: ItemGroup = websiteTypes[0];
    public siteCategory?: ItemGroup[] = [];
    public description?: string = '';

    constructor() { }

}