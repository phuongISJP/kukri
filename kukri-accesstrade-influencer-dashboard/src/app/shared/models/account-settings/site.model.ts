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
    public totalFollowerLevel: string;
    constructor(id?: number, name?: string, url?: string, status?: string,
        type?: string, categories?: Item<string>[], description?: string, traffic?: string, leadGeneration?: string, socialMediaType?: string, totalFollowerLevel?: string) {
        this.id = id;
        this.name = name;
        this.url = url;
        this.status = status;
        this.type = type;
        this.categories = categories;
        this.description = description;
        this.traffic = traffic;
        this.leadGeneration = leadGeneration;
        this.socialMediaType = socialMediaType;
        this.totalFollowerLevel = totalFollowerLevel;
    }
}