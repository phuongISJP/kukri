export class MenuItem {
    name: string;
    icon: string;
    value: string;
    badge: boolean;

    constructor( name?: string, icon?: string, value?: string, badge?: boolean ) {
        this.name = name;
        this.icon = icon;
        this.value = value;
        this.badge = badge;
    }
}
