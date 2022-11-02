import { Item } from './item.model';

export class ItemGroup {
    value: number | string;
    name: string;
    items: Item[] = [];
    checked: boolean;

    constructor( name?: string, value?: number | string, items?: Item[], checked?: boolean ) {
        this.name = name;
        this.value = value;
        this.items = items;
        this.checked = checked;
    }
}

