export class CheckboxGroup {
    name: string;
    value: string;
    isSelected: boolean;
    children: CheckboxGroup[];

    constructor( name?: string, value?: string, isSelected?: boolean, children?: CheckboxGroup[] ) {
        this.name = name;
        this.value = value;
        this.isSelected = isSelected;
        this.children = children;
    }
}

