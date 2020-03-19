import { Item } from './item.model';

export class ItemGroup<T> {
    value: T;
    name: string;
    items: Item<any>[];

    constructor( name?: string, value?: T ) {
        this.name = name;
        this.value = value;
    }
}

