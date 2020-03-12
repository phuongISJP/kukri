export class MenuItem {
    name: string;
    icon: string;
    value: string;
    badge: boolean;
    selected: string;

    constructor( name?: string, icon?: string, value?: string, badge?: boolean, selected?: string   ) {
        this.name = name;
        this.icon = icon;
        this.value = value;
        this.badge = badge;
        this.selected = selected;
    }
}

