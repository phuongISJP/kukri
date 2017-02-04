import { websiteTypes } from '../constants';

export class Website {

    public id: number;
    public name: string;
    public url: string;
    public status?: string;
    public type?: string;
    public categories?: number[] = [];
    public description?;

    constructor() { }

}