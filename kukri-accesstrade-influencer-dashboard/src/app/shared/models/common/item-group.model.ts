import { Item } from "./item.model";

export class ItemGroup<T> {
    value: T;
    name: string;
    items: Item<T>[] = [];
    checked: boolean;

    constructor(name?: string, value?: T, items?: Item<T>[], checked?: boolean) {
        this.name = name;
        this.value = value;
        this.items = items;
        this.checked = checked;
    }
}

