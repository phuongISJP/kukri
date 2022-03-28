import { Item } from '../common/item.model';

export class Site {

    public id: number;
    public name: string;
    public url: string;
    public status: string;
    public type: string;
    public categories: Item<string>[] = [];
    public description;
    public traffic: string;
    public leadGeneration: string;
    public socialMediaType: string;

}