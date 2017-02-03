export class Item {
    value: number;
    name: string;
}

export class ItemGroup {
    value: ( number | string );
    name: string;
    items: Item[];
}
