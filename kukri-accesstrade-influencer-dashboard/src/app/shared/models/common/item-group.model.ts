import { Item } from "./item.model";

export class ItemGroup<T> {
    value: T;
    name: string;
    items: Item<T>[] = [];
    checked: boolean;
    isDisable: boolean;

    constructor(name?: string, value?: T, items?: Item<T>[], checked?: boolean, isDisable?: boolean) {
        this.name = name;
        this.value = value;
        this.items = items;
        this.checked = checked;
        this.isDisable = isDisable;
    }
}

