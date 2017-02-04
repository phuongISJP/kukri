import { websiteTypes } from '../../constants';
import { Item } from '../item.model';

export class Website {

    public id?: number;
    public name?: string;
    public url?: string;
    public status?: string;
    public type?: string;
    public categories?: Item[] = [];
    public description?;

    constructor() { }

}