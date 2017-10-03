import { Item } from './item.model';

export class ItemGroup {
    value: number | string;
    name: string;
    items: Item[];

    constructor( name?: string, value?: number | string ) {
        this.name = name;
        this.value = value;
    }
}

